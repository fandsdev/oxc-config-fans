// Lints a fixture folder the way a user of the package would: the package is
// packed and unpacked into `node_modules` of a temporary project, and its config
// is imported as `oxc-config-fans/oxlint`.

import type { DefineConfigOptions } from 'oxc-config-fans/oxlint'
import { execFile } from 'node:child_process'
import {
	cp,
	mkdir,
	mkdtemp,
	readdir,
	realpath,
	rm,
	symlink,
	writeFile,
} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'

export interface Diagnostic {
	file: string
	line: number
	rule: string
}

interface OxlintReport {
	diagnostics: {
		code?: string
		filename: string
		labels: { span: { line: number } }[]
		message: string
	}[]
	number_of_files: number
}

export interface Workspace {
	lint: (fixture: string, options: DefineConfigOptions) => Promise<Diagnostic[]>
	remove: () => Promise<void>
}

const exec = promisify(execFile)
const ruleCode = /^(.+)\((.+)\)$/
const root = path.join(import.meta.dirname, '..')
const bin = path.join(root, 'node_modules', '.bin')
const fixtures = path.join(import.meta.dirname, 'fixtures')

// Packages that fixtures and the config import, linked from this repository.
const dependencies = [
	'@e18e/eslint-plugin',
	'@tanstack/eslint-plugin-query',
	'eslint-plugin-de-morgan',
	'eslint-plugin-perfectionist',
	'oxlint',
	'tsrs',
	'vitest',
]

function isReport(value: unknown): value is OxlintReport {
	return (
		typeof value === 'object' && value !== null && 'number_of_files' in value
	)
}

// `eslint(no-var)` -> `no-var`, `e18e(prefer-array-at)` -> `e18e/prefer-array-at`
function ruleName(code: string): string {
	const [, plugin, rule] = ruleCode.exec(code) ?? []
	if (plugin === undefined || rule === undefined) {
		return code
	}
	return plugin === 'eslint' ? rule : `${plugin}/${rule}`
}

async function runOxlint(cwd: string): Promise<OxlintReport> {
	// oxlint looks for the type-aware backend in `PATH`, where package managers
	// put `node_modules/.bin` when they run scripts.
	const env = {
		...process.env,
		PATH: [bin, process.env['PATH']].join(path.delimiter),
	}
	const output = await new Promise<string>((resolve, reject) => {
		execFile(
			path.join(bin, 'oxlint'),
			['--format=json'],
			{ cwd, env },
			// oxlint exits with 1 both when it finds problems and when it fails.
			(error, stdout, stderr) => {
				if (stdout.startsWith('{')) {
					resolve(stdout)
				} else {
					reject(
						new Error(`oxlint failed:\n${stdout}${stderr}`, { cause: error }),
					)
				}
			},
		)
	})
	const report: unknown = JSON.parse(output)
	if (!isReport(report) || report.number_of_files === 0) {
		throw new Error(`Unexpected oxlint report: ${output}`)
	}
	return report
}

async function installPackages(dir: string): Promise<void> {
	const modules = path.join(dir, 'node_modules')
	const target = path.join(modules, 'oxc-config-fans')
	await mkdir(target, { recursive: true })

	await exec(
		'pnpm',
		['pack', '--config.ignore-scripts=true', '--pack-destination', dir],
		{ cwd: root },
	)
	const files = await readdir(dir)
	const tarball = files.find(file => file.endsWith('.tgz'))
	if (tarball === undefined) {
		throw new Error('`pnpm pack` did not create a tarball')
	}
	await exec('tar', [
		'-xzf',
		path.join(dir, tarball),
		'-C',
		target,
		'--strip-components=1',
	])

	for (const name of dependencies) {
		const link = path.join(modules, name)
		await mkdir(path.dirname(link), { recursive: true })
		await symlink(path.join(root, 'node_modules', name), link, 'junction')
	}
}

export async function createWorkspace(): Promise<Workspace> {
	const dir = await realpath(
		await mkdtemp(path.join(tmpdir(), 'oxc-config-fans-')),
	)
	await installPackages(dir)

	return {
		async lint(fixture, options) {
			const cwd = await mkdtemp(path.join(dir, 'project-'))
			await cp(path.join(fixtures, 'shared'), cwd, { recursive: true })
			await cp(path.join(fixtures, fixture), cwd, { recursive: true })
			await writeFile(
				path.join(cwd, 'oxlint.config.ts'),
				`import { defineConfig } from 'oxc-config-fans/oxlint'\n\n` +
					`export default defineConfig(${JSON.stringify(options)})\n`,
			)

			const report = await runOxlint(cwd)
			return report.diagnostics
				.map(({ code, filename, labels, message }) => {
					// Syntax errors have no rule: the fixture itself is broken.
					if (code === undefined) {
						throw new Error(`oxlint: ${filename}: ${message}`)
					}
					return {
						file: filename,
						line: labels[0]?.span.line ?? 0,
						rule: ruleName(code),
					}
				})
				.toSorted(
					(a, b) =>
						a.file.localeCompare(b.file, 'en') ||
						a.line - b.line ||
						a.rule.localeCompare(b.rule, 'en'),
				)
		},
		async remove() {
			await rm(dir, { recursive: true })
		},
	}
}

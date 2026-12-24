import type { DefineConfigOptions } from 'oxc-config-fans/oxlint'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

interface Report {
	diagnostics: { code?: string; message: string }[]
	number_of_files: number
}

const root = path.join(import.meta.dirname, '..')

// Puts the code into the script of `.vue` and `.astro` files.
function wrap(file: string, code: string): string {
	if (file.endsWith('.vue') && !code.startsWith('<script')) {
		return `<script setup lang="ts">\n${code}\n</script>\n`
	}
	return file.endsWith('.astro') ? `---\n${code}\n---\n` : `${code}\n`
}

/**
 * Runs oxlint on one file in a temporary project that uses this config.
 *
 * @returns Names of the broken rules, sorted and without duplicates.
 */
export function lint(
	options: DefineConfigOptions,
	file: string,
	code: string,
): string[] {
	// Inside the repository, so `oxc-config-fans/oxlint` resolves to this package.
	mkdirSync(path.join(root, '.tmp'), { recursive: true })
	const cwd = mkdtempSync(path.join(root, '.tmp', 'project-'))
	const target = path.join(cwd, file)

	try {
		mkdirSync(path.dirname(target), { recursive: true })
		writeFileSync(target, wrap(file, code))
		writeFileSync(path.join(cwd, 'tsconfig.json'), '{}')
		writeFileSync(
			path.join(cwd, 'oxlint.config.ts'),
			`import { defineConfig } from 'oxc-config-fans/oxlint'\n\n` +
				`export default defineConfig(${JSON.stringify(options)})\n`,
		)

		const { stderr, stdout } = spawnSync(
			path.join(root, 'node_modules', '.bin', 'oxlint'),
			['--format=json', '--no-ignore=vcs', file],
			{ cwd, encoding: 'utf8' },
		)
		if (!stdout.startsWith('{')) {
			throw new Error(`oxlint failed:\n${stdout}${stderr}`)
		}
		const report: Report = JSON.parse(stdout)
		if (report.number_of_files !== 1) {
			throw new Error(`oxlint did not lint ${file}`)
		}

		const rules = report.diagnostics.map(({ code: rule, message }) => {
			if (rule === undefined) {
				throw new Error(`oxlint: ${message}`)
			}
			// `eslint(no-var)` -> `no-var`, `vue(next-tick-style)` -> `vue/next-tick-style`
			return rule.replace('eslint(', '').replace('(', '/').replace(')', '')
		})
		return [...new Set(rules)].toSorted()
	} finally {
		rmSync(cwd, { recursive: true })
	}
}

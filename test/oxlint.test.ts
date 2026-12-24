// Lints `test/files` with every option enabled and compares the result with
// comments in these files:
//
//   console.log(value) // error: no-console
//
// Lines without a comment must have no problems.

import { spawnSync } from 'node:child_process'
import { globSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, it } from 'vitest'

interface Report {
	diagnostics: {
		code?: string
		filename: string
		labels: { span: { line: number } }[]
		message: string
	}[]
}

const cwd = path.join(import.meta.dirname, 'files')
const oxlint = path.join(cwd, '../../node_modules/.bin/oxlint')
const errorComment = /\/[/*] error: (?<rules>[^*]+?)(?: \*\/\}|$)/

function expectedProblems(file: string): string[] {
	return readFileSync(path.join(cwd, file), 'utf8')
		.split('\n')
		.flatMap((line, index) => {
			const rules = errorComment.exec(line)?.groups?.['rules']
			return rules?.split(', ').map(rule => `${index + 1}: ${rule}`) ?? []
		})
}

function runOxlint(): Map<string, string[]> {
	const { stderr, stdout } = spawnSync(
		oxlint,
		['--config=../oxlint-files.config.ts', '--format=json'],
		{ cwd, encoding: 'utf8' },
	)
	if (!stdout.startsWith('{')) {
		throw new Error(`oxlint failed:\n${stdout}${stderr}`)
	}
	const report: Report = JSON.parse(stdout)
	const problems = new Map<string, string[]>()
	for (const { code, filename, labels, message } of report.diagnostics) {
		// `eslint(no-var)` -> `no-var`, `vue(next-tick-style)` -> `vue/next-tick-style`
		const rule = (code ?? message)
			.replace('eslint(', '')
			.replace('(', '/')
			.replace(')', '')
		const problem = `${labels[0]?.span.line}: ${rule}`
		problems.set(filename, [...(problems.get(filename) ?? []), problem])
	}
	return problems
}

const problems = runOxlint()

it.each(globSync('**/*.{js,jsx,ts,tsx,mts,cts,vue,astro}', { cwd }))(
	'%s',
	file => {
		expect((problems.get(file) ?? []).toSorted()).toEqual(
			expectedProblems(file).toSorted(),
		)
	},
)

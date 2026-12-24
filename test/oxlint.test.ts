import type { DefineConfigOptions } from 'oxc-config-fans/oxlint'
import type { OxlintConfig } from 'oxlint'
import type { Diagnostic, Workspace } from './workspace.ts'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createWorkspace } from './workspace.ts'

// The option sets a project would use, one per optional config file.
const optionSets: Record<string, DefineConfigOptions> = {
	default: {},
	typescript: { typescript: true },
	vue: { typescript: true, vue: true },
	react: { typescript: true, react: true },
	nextjs: { typescript: true, nextjs: true },
	astro: { typescript: true, astro: true },
	query: { typescript: true, query: true },
	vitest: { typescript: true, vitest: true },
	perfectionist: { typescript: true, perfectionist: true },
	opinionated: { typescript: true, vitest: true, opinionated: true },
}

// Rules that the config turns off, by the option that does it. Each one is
// broken in `fixtures/disabled`.
const disabledRules: Record<
	string,
	{ plugins: NonNullable<OxlintConfig['plugins']>; rules: string[] }
> = {
	default: {
		plugins: ['import', 'promise', 'unicorn'],
		rules: [
			'import/no-unassigned-import',
			'no-irregular-whitespace',
			'no-nested-ternary',
			'no-underscore-dangle',
			'promise/always-return',
			'unicorn/consistent-function-scoping',
			'unicorn/explicit-length-check',
			'unicorn/filename-case',
			'unicorn/no-abusive-eslint-disable',
			'unicorn/no-array-callback-reference',
			'unicorn/no-array-for-each',
			'unicorn/no-array-reduce',
			'unicorn/no-null',
			'unicorn/no-object-as-default-parameter',
			'unicorn/no-useless-undefined',
			'unicorn/prefer-dom-node-dataset',
			'unicorn/prefer-global-this',
			'unicorn/require-post-message-target-origin',
		],
	},
	typescript: {
		plugins: ['typescript'],
		rules: [
			'init-declarations',
			'no-empty-function',
			'no-redeclare',
			'no-shadow',
			'no-undef',
			'typescript/no-explicit-any',
			'typescript/no-extraneous-class',
			'typescript/no-meaningless-void-operator',
			'typescript/no-misused-spread',
			'typescript/no-redundant-type-constituents',
			'typescript/no-unnecessary-parameter-property-assignment',
			'typescript/no-useless-default-assignment',
			'typescript/no-useless-empty-export',
			'typescript/require-array-sort-compare',
		],
	},
	vue: {
		plugins: ['typescript', 'vue'],
		rules: [
			'typescript/prefer-function-type',
			'vue/no-this-in-before-route-enter',
			'vue/require-default-export',
		],
	},
	react: {
		plugins: ['react'],
		rules: ['react/react-in-jsx-scope'],
	},
	opinionated: {
		plugins: ['typescript', 'unicorn'],
		rules: ['typescript/consistent-type-definitions', 'unicorn/filename-case'],
	},
}

function format(diagnostics: Diagnostic[]): string {
	return diagnostics
		.map(({ file, line, rule }) => `${file}:${line} ${rule}`)
		.join('\n')
}

function rulesOf(diagnostics: Diagnostic[]): string[] {
	return [...new Set(diagnostics.map(({ rule }) => rule))]
}

let workspace: Workspace

beforeAll(async () => {
	workspace = await createWorkspace()
})

afterAll(async () => {
	await workspace.remove()
})

describe('reports problems', () => {
	// `astro` only adds globals, see the `options` tests.
	const { astro: _, ...reporting } = optionSets

	it.each(Object.entries(reporting))('%s', async (name, options) => {
		const diagnostics = await workspace.lint(`invalid/${name}`, options)

		expect(format(diagnostics)).toMatchSnapshot()
	})
})

describe('accepts clean code', () => {
	const everything: DefineConfigOptions = Object.assign(
		{},
		...Object.values(optionSets),
	)

	it.each(Object.entries({ ...optionSets, everything }))(
		'%s',
		async (_name, options) => {
			const diagnostics = await workspace.lint('valid', options)

			expect(format(diagnostics)).toBe('')
		},
	)
})

describe('keeps disabled rules silent', () => {
	it.each(Object.entries(disabledRules))(
		'%s',
		async (name, { plugins, rules }) => {
			const fixture = `disabled/${name}`
			const options = optionSets[name]

			const actual = rulesOf(await workspace.lint(fixture, options ?? {}))

			expect(actual.filter(rule => rules.includes(rule))).toEqual([])

			// Turned back on, every rule must fire: otherwise the fixture doesn't
			// break it and the check above proves nothing.
			const forced = rulesOf(
				await workspace.lint(fixture, {
					...options,
					extends: [
						{
							overrides: [
								{
									files: ['src/**'],
									plugins,
									rules: Object.fromEntries(rules.map(rule => [rule, 'error'])),
								},
							],
						},
					],
				}),
			)

			expect(forced).toEqual(expect.arrayContaining(rules))
		},
	)
})

describe('options', () => {
	it('astro adds globals to .astro files only', async () => {
		const diagnostics = await workspace.lint('globals', {
			astro: true,
			extends: [{ rules: { 'no-undef': 'error' } }],
		})

		expect(format(diagnostics)).toMatchSnapshot()
	})

	it('e18e can be disabled', async () => {
		const enabled = rulesOf(await workspace.lint('invalid/default', {}))
		const disabled = rulesOf(
			await workspace.lint('invalid/default', { e18e: false }),
		)

		expect(enabled).toContain('e18e/prefer-array-at')
		expect(disabled).toEqual(
			enabled.filter(rule => rule !== 'e18e/prefer-array-at'),
		)
	})

	it('options turn off type-aware rules and type checking', async () => {
		const rules = rulesOf(
			await workspace.lint('invalid/typescript', {
				typescript: true,
				options: { typeAware: false, typeCheck: false },
			}),
		)

		expect(rules).toContain('typescript/no-explicit-any')
		expect(rules).not.toContain('typescript/no-floating-promises')
		expect(rules).not.toContain('typescript/TS2322')
	})

	it('categories override the default ones', async () => {
		const rules = rulesOf(
			await workspace.lint('invalid/default', {
				categories: { suspicious: 'off' },
			}),
		)

		// `no-new` comes from the category, `no-console` is set by the config.
		expect(rules).not.toContain('no-new')
		expect(rules).toContain('no-console')
	})

	it('extends overrides the config', async () => {
		const rules = rulesOf(
			await workspace.lint('invalid/default', {
				extends: [{ rules: { 'no-console': 'off' } }],
			}),
		)

		expect(rules).not.toContain('no-console')
		expect(rules).toContain('curly')
	})

	it('ignorePatterns skips files', async () => {
		const diagnostics = await workspace.lint('invalid/default', {
			ignorePatterns: ['src/**'],
		})

		expect(diagnostics).toEqual([])
	})
})

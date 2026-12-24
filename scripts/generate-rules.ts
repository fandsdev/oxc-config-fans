#!/usr/bin/env node

// Generates RULES.md, a catalog of every rule this config can enable: its
// status and the option that turns it on. `--check` fails if RULES.md is
// stale, so new oxlint rules and config changes show up in CI.

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

interface OxlintRule {
	category: string
	docs_url: string
	scope: string
	value: string
}

type Severity = string | [string, ...unknown[]]

interface ResolvedConfig {
	categories?: Record<string, string>
	overrides?: {
		plugins?: string[]
		rules?: Record<string, Severity>
	}[]
	plugins?: string[]
	rules?: Record<string, Severity>
}

// `undefined`: the plugin is used, but the rule is not turned on.
type Status = 'error' | 'off' | 'warn' | undefined

const root = process.cwd()
const output = path.join(root, 'RULES.md')
const bin = path.join(root, 'node_modules', '.bin')

// Each option on its own, then combined with `opinionated`, which adds rules
// only next to other options.
const singleOptions: [string, Record<string, unknown>][] = [
	['typescript', { typescript: true }],
	['vue', { vue: true }],
	['vue.a11y', { vue: { a11y: true } }],
	['react', { react: true }],
	['nextjs', { nextjs: true }],
	['astro', { astro: true }],
	['query', { query: true }],
	['vitest', { vitest: true }],
	['perfectionist', { perfectionist: true }],
	['opinionated', { opinionated: true }],
]
const variants: [string, Record<string, unknown>][] = [
	['default', {}],
	...singleOptions,
	...singleOptions
		.filter(([name]) => name !== 'opinionated')
		.map(([name, options]): [string, Record<string, unknown>] => [
			`opinionated + ${name}`,
			{ ...options, opinionated: true },
		]),
]

function run(args: string[], options?: Record<string, unknown>): unknown {
	const env = options
		? { ...process.env, RULES_OPTIONS: JSON.stringify(options) }
		: process.env
	return JSON.parse(
		execFileSync(path.join(bin, 'oxlint'), args, {
			cwd: root,
			encoding: 'utf8',
			env,
		}),
	)
}

function isRuleList(value: unknown): value is OxlintRule[] {
	return (
		Array.isArray(value) &&
		value.every(
			item => typeof item === 'object' && item !== null && 'scope' in item,
		)
	)
}

function isConfig(value: unknown): value is ResolvedConfig {
	return typeof value === 'object' && value !== null && 'rules' in value
}

function loadConfig(options?: Record<string, unknown>): ResolvedConfig {
	const config = run(
		['-c', 'scripts/rules.config.ts', '--print-config'],
		options,
	)
	if (!isConfig(config)) {
		throw new Error('Unexpected `oxlint --print-config` output')
	}
	return config
}

// `--rules` names plugins with underscores, configs use dashes.
function pluginName(scope: string): string {
	return scope.replaceAll('_', '-')
}

function ruleName(rule: OxlintRule): string {
	return rule.scope === 'eslint'
		? rule.value
		: `${pluginName(rule.scope)}/${rule.value}`
}

function toStatus(severity: Severity): Status {
	const level = Array.isArray(severity) ? severity[0] : severity
	if (level === 'allow' || level === 'off') {
		return 'off'
	}
	return level === 'warn' ? 'warn' : 'error'
}

const strictness: Status[] = [undefined, 'off', 'warn', 'error']

function strictest(statuses: Status[]): Status {
	let result: Status
	for (const status of statuses) {
		if (strictness.indexOf(status) > strictness.indexOf(result)) {
			result = status
		}
	}
	return result
}

function scopesOf(config: ResolvedConfig): ResolvedConfig[] {
	return [config, ...(config.overrides ?? [])]
}

function pluginsOf(config: ResolvedConfig): Set<string> {
	return new Set([
		'eslint',
		...scopesOf(config).flatMap(scope => scope.plugins ?? []),
	])
}

// The status of a configured rule, strictest across root and overrides.
function configuredStatus(config: ResolvedConfig, name: string): Status {
	return strictest(
		scopesOf(config)
			.map(scope => scope.rules?.[name])
			.filter(severity => severity !== undefined)
			.map(toStatus),
	)
}

function nativeStatus(config: ResolvedConfig, rule: OxlintRule): Status {
	const configured = configuredStatus(config, ruleName(rule))
	if (configured || !pluginsOf(config).has(pluginName(rule.scope))) {
		return configured
	}
	// Categories also apply to plugins that are enabled only in overrides.
	const category = config.categories?.[rule.category]
	return category && category !== 'off' && category !== 'allow'
		? toStatus(category)
		: undefined
}

const rules = run(['--rules', '--format=json'])
if (!isRuleList(rules)) {
	throw new Error('Unexpected `oxlint --rules` output')
}
const full = loadConfig()
const configs = variants.map(([name, options]): [string, ResolvedConfig] => [
	name,
	loadConfig(options),
])

// The first option, in `variants` order, that gives a rule its final status.
function enabledBy(status: (config: ResolvedConfig) => Status): string {
	const target = status(full)
	if (!target) {
		return ''
	}
	const match = configs.find(([, config]) => status(config) === target)
	return match ? `\`${match[0]}\`` : 'several options'
}

interface Row {
	category: string
	enabledBy: string
	name: string
	status: Status
	url: string
}

const nativePlugins = new Set(rules.map(rule => pluginName(rule.scope)))
const usedPlugins = pluginsOf(full)
const sections = new Map<string, Row[]>()

function addRow(plugin: string, row: Row) {
	const rows = sections.get(plugin) ?? []
	rows.push(row)
	sections.set(plugin, rows)
}

for (const rule of rules) {
	const plugin = pluginName(rule.scope)
	if (!usedPlugins.has(plugin)) {
		continue
	}
	addRow(plugin, {
		category: rule.category,
		enabledBy: enabledBy(config => nativeStatus(config, rule)),
		name: ruleName(rule),
		status: nativeStatus(full, rule),
		url: rule.docs_url,
	})
}

// JS plugins don't appear in `--rules`, so only their configured rules are known.
const jsRuleNames = new Set(
	scopesOf(full)
		.flatMap(scope => Object.keys(scope.rules ?? {}))
		.filter(name => {
			const slash = name.lastIndexOf('/')
			return slash !== -1 && !nativePlugins.has(name.slice(0, slash))
		}),
)
const jsPlugins = new Set<string>()
for (const name of jsRuleNames) {
	const plugin = name.slice(0, name.lastIndexOf('/'))
	jsPlugins.add(plugin)
	addRow(plugin, {
		category: '',
		enabledBy: enabledBy(config => configuredStatus(config, name)),
		name,
		status: configuredStatus(full, name),
		url: '',
	})
}

const pluginOrder = [...sections.keys()].toSorted((a, b) => {
	if (jsPlugins.has(a) !== jsPlugins.has(b)) {
		return jsPlugins.has(a) ? 1 : -1
	}
	if (a === 'eslint' || b === 'eslint') {
		return a === 'eslint' ? -1 : 1
	}
	return a.localeCompare(b)
})

function count(rows: Row[], test: (status: Status) => boolean): number {
	return rows.filter(row => test(row.status)).length
}

const isOn = (status: Status) => status === 'error' || status === 'warn'

function anchor(plugin: string): string {
	return plugin.replaceAll(/[^\w-]/g, '')
}

const summary = pluginOrder.map(plugin => {
	const rows = sections.get(plugin) ?? []
	const on = count(rows, isOn)
	const off = count(rows, status => status === 'off')
	const notOn = jsPlugins.has(plugin)
		? '?'
		: count(rows, status => status === undefined)
	return `| [${plugin}](#${anchor(plugin)}) | ${on} | ${off} | ${notOn} |`
})

function statusLabel(status: Status): string {
	if (status === 'off') {
		return '🚫 off'
	}
	return status ? `✅ ${status}` : '➖ not enabled'
}

// GitHub sizes each table by its content. Non-breaking spaces in the header
// make every column wider than its longest cell, so all tables line up.
const columns = [
	['Rule', 112],
	['Status', 24],
	['Enabled by', 40],
	['Category', 20],
] as const
const header = [
	`| ${columns.map(([label, width]) => label + '&nbsp;'.repeat(width)).join(' | ')} |`,
	`| ${columns.map(() => '---').join(' | ')} |`,
].join('\n')

function table(plugin: string): string {
	const js = jsPlugins.has(plugin)
	const rows = (sections.get(plugin) ?? [])
		.toSorted((a, b) => a.name.localeCompare(b.name))
		.map(row => {
			const name = row.url ? `[\`${row.name}\`](${row.url})` : `\`${row.name}\``
			const category = js ? 'JS plugin' : row.category
			return `| ${name} | ${statusLabel(row.status)} | ${row.enabledBy} | ${category} |`
		})
	return `## ${plugin}\n\n${header}\n${rows.join('\n')}`
}

const skipped = [...nativePlugins]
	.filter(plugin => !usedPlugins.has(plugin))
	.toSorted()
	.map(plugin => `\`${plugin}\``)
	.join(', ')

const markdown = `# Rules

Every rule this config can enable, with its status and the option that turns
it on. Generated from \`src/oxlint/configs\` by \`pnpm build\`.

- **Status**: ✅ \`error\` or \`warn\` means the rule is on. 🚫 \`off\` means
  it is turned off on purpose. ➖ \`not enabled\` means oxlint has the rule, but
  this config doesn't turn it on.
- **Enabled by**: the option that sets this status. \`default\` means no
  option is needed.
- A rule that differs between files shows its strictest status: \`error\` in
  \`.ts\` files and \`off\` in tests shows \`error\`.
- Plugins this config never enables are left out: ${skipped}.
- Rules of JS plugins are listed only when this config sets them: oxlint can't
  list the rest, so their **Not enabled** count is \`?\`.

| Plugin | Enabled | Off | Not enabled |
| --- | --- | --- | --- |
${summary.join('\n')}

${pluginOrder.map(plugin => table(plugin)).join('\n\n')}
`

const formatted = execFileSync(
	path.join(bin, 'oxfmt'),
	['--stdin-filepath=RULES.md'],
	{ cwd: root, encoding: 'utf8', input: markdown },
)

if (process.argv.includes('--check')) {
	if (readFileSync(output, 'utf8') !== formatted) {
		// oxlint-disable-next-line no-console
		console.error(
			'RULES.md is out of date. Run `pnpm build` and review the diff.',
		)
		process.exit(1)
	}
} else {
	writeFileSync(output, formatted, 'utf8')
	// oxlint-disable-next-line no-console
	console.log('✅ Generated RULES.md')
}

import type { DefineConfigOptions } from 'oxc-config-fans/oxlint'
import { describe, expect, it } from 'vitest'
import { lint } from './lint.ts'

const everything: DefineConfigOptions = {
	typescript: true,
	vue: true,
	react: true,
	nextjs: true,
	astro: true,
	query: true,
	vitest: true,
	perfectionist: true,
	opinionated: true,
}

describe('default', () => {
	it.each([
		['no-console', 'console.log(1)'],
		['import/no-mutable-exports', 'export let a = 1\na = 2'],
		['node/handle-callback-err', 'export const a = error => 1'],
		['promise/param-names', 'export const a = new Promise(ok => ok(1))'],
		['unicorn/no-zero-fractions', 'export const a = 1.0'],
		[
			'de-morgan/no-negated-conjunction',
			'export const a = (b, c) => !(b && c)',
		],
		['e18e/prefer-array-to-sorted', 'export const a = b => [...b].sort()'],
	])('enables %s', (rule, code) => {
		expect(lint({}, 'script.js', code)).toContain(rule)
	})

	it.each(['a.jsx', 'a.ts', 'a.tsx', 'A.vue', 'A.astro'])('lints %s', file => {
		expect(lint({}, file, 'console.log(!(1 && 2))')).toEqual(
			expect.arrayContaining([
				'de-morgan/no-negated-conjunction',
				'no-console',
			]),
		)
	})

	it('allows console.warn and console.error', () => {
		expect(lint({}, 'a.js', 'console.warn(1)\nconsole.error(2)')).toEqual([])
	})
})

describe('typescript', () => {
	it.each(['a.ts', 'a.tsx', 'a.mts', 'a.cts', 'A.vue', 'A.astro'])(
		'bans any in %s',
		file => {
			expect(
				lint({ typescript: true }, file, 'console.warn(1 as any)'),
			).toContain('typescript/no-explicit-any')
		},
	)

	it.each(['a.test.ts', 'a.spec.tsx', '__tests__/a.ts'])(
		'allows any in %s',
		file => {
			expect(
				lint({ typescript: true }, file, 'export const a: any = 1'),
			).toEqual([])
		},
	)

	it.each(['a.ts', 'a.tsx'])('checks types in %s', file => {
		const code =
			"export const a: number = 'b'\nexport const c = [1].filter(async b => b > 0)"

		expect(lint({ typescript: true }, file, code)).toEqual([
			'typescript/TS2322',
			'typescript/no-misused-promises',
		])
		expect(
			lint(
				{ typescript: true, options: { typeAware: false, typeCheck: false } },
				file,
				code,
			),
		).toEqual([])
	})

	it('turns off core rules that TypeScript replaces', () => {
		const code =
			'let a\na = 1\na += 1\nexport function b() {}\nb()\nconsole.warn(a)'

		expect(lint({ typescript: true }, 'a.js', code)).toEqual([
			'init-declarations',
			'no-empty-function',
		])
		expect(lint({ typescript: true }, 'a.ts', code)).toEqual([])
	})
})

describe('vue', () => {
	it('enables Vue rules', () => {
		expect(
			lint({ vue: true }, 'A.vue', "defineProps({ 'user-name': String })"),
		).toEqual(['vue/define-props-declaration', 'vue/prop-name-casing'])
	})

	it('keeps disabled rules off', () => {
		const code = `<script>
export const a = 1
</script>`
		const guard = `<script>
export default {
	beforeRouteEnter() {
		this.a = 1
	},
}
</script>`

		expect(lint({ vue: true }, 'A.vue', code)).toEqual([])
		expect(lint({ vue: true }, 'A.vue', guard)).toEqual([])
	})

	it('allows function types as interfaces', () => {
		const code = 'interface A {\n\t(): void\n}\ndefineProps<{ a: A }>()'

		expect(lint({ typescript: true }, 'A.vue', code)).toEqual([
			'typescript/prefer-function-type',
		])
		expect(lint({ typescript: true, vue: true }, 'A.vue', code)).toEqual([])
	})
})

describe('react', () => {
	it.each(['a.jsx', 'a.tsx'])(
		'enables React and Compiler rules in %s',
		file => {
			const code = `import { useRef } from 'react'
export function A() {
	const ref = useRef(0)
	return <p>Don't {ref.current}</p>
}`
			const rules = ['react/no-unescaped-entities', 'react/refs']

			expect(lint({ react: true }, file, code)).toEqual(rules)
			// Next.js enables React rules too.
			expect(lint({ nextjs: true }, file, code)).toEqual(rules)
		},
	)
})

describe('nextjs', () => {
	it('enables Next.js rules', () => {
		expect(
			lint({ nextjs: true }, 'a.jsx', 'export const A = () => <img alt="" />'),
		).toEqual(['next/no-img-element'])
	})
})

describe('astro', () => {
	it('adds globals to .astro files', () => {
		const options: DefineConfigOptions = {
			extends: [{ rules: { 'no-undef': 'error' } }],
		}
		const code = 'globalThis.a = [Astro.props, Fragment]'

		expect(lint(options, 'A.astro', code)).toEqual(['no-undef'])
		expect(lint({ ...options, astro: true }, 'A.astro', code)).toEqual([])
	})
})

describe('query', () => {
	it.each(['a.js', 'a.tsx', 'A.vue'])('enables Query rules in %s', file => {
		const code = `import { useQuery } from '@tanstack/react-query'
const { data, ...rest } = useQuery({ queryKey: ['a'] })
console.warn(data, rest)`

		expect(lint({ query: true }, file, code)).toEqual([
			'@tanstack/query/no-rest-destructuring',
		])
	})
})

describe('perfectionist', () => {
	it('sorts named imports and exports', () => {
		const code =
			"import { b, a } from './b.js'\nb(a)\nexport { d, c } from './c.js'"

		expect(lint({ perfectionist: true }, 'a.js', code)).toEqual([
			'perfectionist/sort-named-exports',
			'perfectionist/sort-named-imports',
		])
	})
})

describe('vitest', () => {
	const code = `import { expect, it } from 'vitest'
it('a', () => {
	expect(1)
})
it('b', () => {
	expect(1).toBe(1)
})`

	it.each(['a.test.js', 'a.test.tsx', 'a.spec.ts', '__tests__/a.jsx'])(
		'enables Vitest rules in %s',
		file => {
			expect(lint({ vitest: true }, file, code)).toEqual([
				'vitest/valid-expect',
			])
			expect(lint({ vitest: true, opinionated: true }, file, code)).toEqual([
				'vitest/padding-around-test-blocks',
				'vitest/valid-expect',
			])
		},
	)

	it('ignores other files', () => {
		expect(lint({ vitest: true, opinionated: true }, 'a.js', code)).toEqual([])
	})
})

describe('opinionated', () => {
	it.each([
		['UserCard.vue', 'user-card.vue'],
		['UserCard.astro', 'user-card.astro'],
		['pages/about-us.astro', 'pages/AboutUs.astro'],
		['UserCard.stories.ts', 'user-card.stories.ts'],
	])('requires %s instead of %s', (valid, invalid) => {
		expect(lint({ opinionated: true }, valid, 'console.warn(1)')).toEqual([])
		expect(lint({ opinionated: true }, invalid, 'console.warn(1)')).toEqual([
			'unicorn/filename-case',
		])
	})

	it('changes the style of array types', () => {
		const code = 'export type A = Array<number | string>'

		expect(lint({ typescript: true }, 'a.ts', code)).toEqual([
			'typescript/array-type',
		])
		expect(lint({ typescript: true, opinionated: true }, 'a.ts', code)).toEqual(
			[],
		)
	})
})

describe('options', () => {
	it('e18e turns off the plugin', () => {
		const code = 'export const a = b => [...b].sort()'

		expect(lint({ e18e: false }, 'a.js', code)).not.toContain(
			'e18e/prefer-array-to-sorted',
		)
	})

	it('extends overrides the config', () => {
		expect(
			lint(
				{ extends: [{ rules: { 'no-console': 'off' } }] },
				'a.js',
				'console.log(1)',
			),
		).toEqual([])
	})
})

describe('clean code passes with every option', () => {
	it.each([
		[
			'user.ts',
			`export interface User {
	name: string
	tags: string[]
}

export async function save(user: User): Promise<string> {
	const response = await fetch('/users', {
		body: JSON.stringify(user),
		method: 'POST',
	})
	if (!response.ok) {
		throw new Error('Failed to save the user')
	}
	return response.text()
}`,
		],
		[
			'UserCard.vue',
			`import { ref } from 'vue'

interface Props {
	name: string
	tags?: string[]
}

const { name, tags = [] } = defineProps<Props>()
const emit = defineEmits<{ select: [name: string] }>()
const isOpen = ref(false)

function open(): void {
	isOpen.value = tags.length > 0
	emit('select', name)
}

defineExpose({ open })`,
		],
	])('%s', (file, code) => {
		expect(lint(everything, file, code)).toEqual([])
	})

	it('Counter.tsx', () => {
		const code = `import { useState } from 'react'

export function Counter({ start }: { start: number }) {
	const [count, setCount] = useState(start)
	return (
		<button
			onClick={() => {
				setCount(count + 1)
			}}
			type="button"
		>
			{count}
		</button>
	)
}`
		// React is not installed here, so its types can't be checked.
		const options = { typeAware: false, typeCheck: false }

		expect(lint({ ...everything, options }, 'Counter.tsx', code)).toEqual([])
	})
})

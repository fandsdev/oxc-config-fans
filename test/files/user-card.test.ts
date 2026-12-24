import { expect, it } from 'vitest'

it('allows any in tests', () => {
	const value: any = 1

	expect(value) // error: vitest/valid-expect
})
it('needs a blank line above', () => { // error: vitest/padding-around-test-blocks
	expect(1).toBe(1)
})

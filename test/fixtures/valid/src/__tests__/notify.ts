import { expect, it } from 'vitest'
import type { User } from '../script.ts'
import { notify } from '../script.ts'

it('passes the user to the handler', () => {
	const user: User = { name: 'Ed', tags: [] }
	const calls: User[] = []

	notify(user, true, value => {
		calls.push(value)
	})

	expect(calls).toEqual([user])
})

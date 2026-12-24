export type UserId = number | string

// Both `type` and `interface` are allowed.
export type Settings = {
	ids: (number | string)[] // error: typescript/array-type
	names: Array<string> // error: typescript/array-type
	tags: UserId[]
	value: any // error: typescript/no-explicit-any
}

export interface User {
	id: UserId
	name: string
}

export const limit: number = 'ten' // error: typescript/TS2322

async function save(user: User): Promise<string> {
	const response = await fetch('/users', {
		body: JSON.stringify(user),
		method: 'POST',
	})
	return response.text()
}

export function saveAll(users: User[], target: EventTarget): string[] {
	// Async functions are allowed as callbacks that return nothing.
	target.addEventListener('save', async () => {
		await Promise.all(users.map(async user => save(user)))
	})
	users.filter(async user => save(user)) // error: typescript/no-misused-promises

	// `init-declarations` is off in TypeScript.
	let names: string[]
	if (users.length > 10) {
		names = ['Many users']
		console.warn(names)
	} else {
		names = users.map(user => user.name)
	}
	return names
}

export function noop(): void {}

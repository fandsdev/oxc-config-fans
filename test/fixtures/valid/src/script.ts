export interface User {
	name: string
	tags: string[]
}

export type Handler = (user: User) => void

export async function save(user: User): Promise<string> {
	const response = await fetch('/users', {
		body: JSON.stringify(user),
		method: 'POST',
	})
	return response.text()
}

export function notify(user: User, isSilent: boolean, handler: Handler): void {
	if (!isSilent) {
		console.warn(user.name)
	}
	handler(user)
}

// Async callbacks are allowed where a `void` function is expected.
export function subscribe(users: User[], target: EventTarget): void {
	target.addEventListener('save', async () => {
		await Promise.all(users.map(async user => save(user)))
	})
}

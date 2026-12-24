interface Named {
	(name: string): string
}

type User = {
	greet: Named
	tags: Array<string>
	value: any
}

export function open(user: User): void {
	// @ts-ignore
	user.tags.length > 1
	fetch('/user')
	user.tags.filter(async tag => tag)
}

export const total: number = 'text'

export const element = <p>{total}</p>

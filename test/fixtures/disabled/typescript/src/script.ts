/* Every rule broken here is turned off on purpose. */

export interface Point {
	x: number
}
export const Point = { x: 0 }

export class User {
	constructor(public name: string) {
		this.name = name
	}
}

export function noop(): void {}

export function sort(items: number[], fallback: unknown | string): string {
	let title: string
	if (items.length > 1) {
		title = appVersion
	} else {
		items.push(1)
		title = 'Sorted'
	}
	const label = (items: string[]): string => items.join(' ')
	void noop()
	items.sort()
	return label([...title, String(fallback)])
}

export function greet({ name = 'Ed' }: { name: string }): string {
	return name
}

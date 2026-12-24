import { readFile } from 'fs'
import { default as path, type ParsedPath } from 'node:path'

export function first(a: string, b: string): string | undefined {
	if (!(a && b)) return path.basename(a)
	console.log(a)
	return a[a.length - 1]
}

export function read(file: string): void {
	readFile(file, error => {
		first(file, file)
	})
	new Promise((ok, fail) => ok(fail))
}

export const element = <p>{first}</p>

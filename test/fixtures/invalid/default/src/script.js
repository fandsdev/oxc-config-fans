import { readFile } from 'fs'
import { default as path } from 'node:path'

export function first(a, b) {
	if (!(a && b)) return path.basename(a)
	console.log(a)
	return a[a.length - 1]
}

export function read(file) {
	readFile(file, error => {
		first(file, file)
	})
	new Promise((ok, fail) => ok(fail))
}

export const wrap = globalThis => [globalThis]

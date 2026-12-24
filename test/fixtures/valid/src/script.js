import { readFile } from 'node:fs'
import path, { basename, extname } from 'node:path'

const patterns = new Set(['.js', '.ts'])

// `error` must be handled, `console.warn` and `console.error` are allowed.
export function read(file, callback) {
	readFile(path.resolve(file), (error, content) => {
		if (error) {
			console.error(error)
			return
		}
		callback(content)
	})
}

// `prefer-const` reports destructuring only when all variables can be constant.
export function parse(file) {
	let { base, extension } = { base: basename(file), extension: extname(file) }
	if (!patterns.has(extension)) {
		console.warn(`Unknown extension: ${extension}`)
		extension = '.js'
	}
	return { base, extension }
}

// `prefer-ternary` ignores branches that take several lines.
export function describe(user) {
	let text = ''
	if (user.isAdmin) {
		text = [
			user.name,
			user.role,
		].join(', ')
	} else {
		text = user.name
	}
	return text
}

export async function load(url) {
	const response = await fetch(url)
	return response.json()
}

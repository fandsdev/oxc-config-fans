import { basename, resolve } from 'node:path'
import { readFile, access } from 'node:fs' // error: perfectionist/sort-named-imports

export let lastFile = '' // error: import/no-mutable-exports

export function read(file, callback) {
	lastFile = basename(file)
	access(file, error => { // error: no-unused-vars, node/handle-callback-err
		console.log(file) // error: no-console
	})
	readFile(resolve(file), (error, content) => {
		if (error) {
			console.error(error)
			return
		}
		callback(content)
	})
}

export function wait(delay) {
	return new Promise(done => { // error: promise/param-names
		setTimeout(done, delay)
	})
}

export function sortNames(users) {
	const names = users.map(user => user.name)
	if (!(names.length > 0 && names[0])) { // error: de-morgan/no-negated-conjunction
		return names
	}
	names.forEach(name => { // error: unicorn/no-array-for-each
		console.warn(name)
	})
	return [...names].sort() // error: e18e/prefer-array-to-sorted, unicorn/no-array-sort
}

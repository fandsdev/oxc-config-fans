/* Every rule broken here is turned off on purpose. */
import './polyfill.js'

export function load(items, options = { limit: 10 }) {
	const _cache = null
	const parse = value => value.trim()
	if (items.length) {
		items.forEach(item => {
			parse(item)
		})
	}
	const index = items.map(parse).reduce((all, item) => `${all}, ${item}`, '')
	return index ?? _cache ?? options
}

export function save(url, element) {
	window.fetch(url)
		.then(() => {
			element.setAttribute('data-saved', 'true')
		})
		.catch(() => {
			window.postMessage('failed')
		})
	return undefined
}

export const size = (isSmall, isLarge) => (isSmall ? 1 : (isLarge ? 3 : 2))

export const space = 1

// eslint-disable-next-line
export const last = 1

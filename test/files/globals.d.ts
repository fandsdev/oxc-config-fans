// Libraries that the files import, but this repository doesn't install.
declare module '@tanstack/react-query'
declare module 'react'
declare module 'vue'

declare namespace JSX {
	type IntrinsicElements = Record<string, unknown>
}

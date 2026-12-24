// Minimal types of the libraries that fixtures import.

declare module 'react' {
	export type ReactNode = unknown
	export function memo<T>(component: T): T
	export function useEffect(effect: () => void, deps?: unknown[]): void
	export function useRef<T>(value: T): { current: T }
	export function useState<T>(value: T): [T, (value: T) => void]

	export namespace JSX {
		type Element = unknown
		type IntrinsicElements = Record<string, unknown>
	}
}

declare module 'next/image' {
	export default function Image(props: {
		alt: string
		height: number
		src: string
		width: number
	}): unknown
}

declare module '@tanstack/react-query' {
	export class QueryClient {
		clear(): void
	}
	export function useQuery<T>(options: {
		queryFn: () => T
		queryKey: unknown[]
	}): { data: Awaited<T> | undefined; isLoading: boolean }
}

declare module 'vue' {
	export function nextTick(callback?: () => void): Promise<void>
	export function ref<T>(value: T): { value: T }
}

declare namespace JSX {
	type Element = unknown
	type IntrinsicElements = Record<string, unknown>
}

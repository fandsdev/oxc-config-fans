import { useRef } from 'react'

export function Page(): unknown {
	const ref = useRef(0)
	return (
		<main>
			<img alt="Logo" src="/logo.png" />
			<script src="https://example.com/script.js" />
			{ref.current}
		</main>
	)
}

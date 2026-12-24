import { useEffect, useRef, useState } from 'react'

interface CounterProps {
	start: number
	tags: Array<string> // error: typescript/array-type
	value: any // error: typescript/no-explicit-any
}

export function Counter({ start, tags, value }: CounterProps) {
	const [count, setCount] = useState(start)
	const renders = useRef(0)

	useEffect(() => {
		setCount(start) // error: react/no-deriving-state-in-effects, react/set-state-in-effect
	}, [start])

	return (
		<section>
			<h1>Don't panic: {value}</h1> {/* error: react/no-unescaped-entities */}
			<img alt="Logo" src="/logo.png" /> {/* error: next/no-img-element */}
			<p>{renders.current}</p> {/* error: react/refs */}
			<button
				onClick={() => {
					setCount(count + 1)
				}}
				type="button"
			>
				{tags.join(', ')}: {count}
			</button>
		</section>
	)
}

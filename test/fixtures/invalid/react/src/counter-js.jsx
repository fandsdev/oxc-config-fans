import { memo, useEffect, useRef, useState } from 'react'

export const Title = memo(() => <h1>Don't panic</h1>)

export function Counter({ start }) {
	const [count, setCount] = useState(0)
	const ref = useRef(start)
	useEffect(() => {
		setCount(start)
	}, [start])
	if (start > 1) {
		useEffect(() => {
			document.title = 'Counter'
		})
	}
	return (
		<p>
			{ref.current} {count}
		</p>
	)
}

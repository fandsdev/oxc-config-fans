import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

interface CounterProps {
	start: number
	title: string
}

export function Counter({ start, title }: CounterProps): ReactNode {
	const [count, setCount] = useState(start)

	useEffect(() => {
		document.title = `${title}: ${count}`
	}, [count, title])

	return (
		<button
			onClick={() => {
				setCount(count + 1)
			}}
			type="button"
		>
			{count}
		</button>
	)
}

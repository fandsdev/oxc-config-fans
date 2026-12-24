import Image from 'next/image'

export function List({ items }) {
	return (
		<ul>
			{items.map(item => (
				<li key={item.id}>
					<Image alt={item.name} height={40} src={item.image} width={40} />
				</li>
			))}
		</ul>
	)
}

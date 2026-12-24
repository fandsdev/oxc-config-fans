import { useQuery } from '@tanstack/react-query'

export function Users({ id }) {
	const { data, ...rest } = useQuery({ // error: @tanstack/query/no-rest-destructuring
		queryFn: async () => {
			const response = await fetch(`/users/${id}`)
			return response.json()
		},
		queryKey: ['users', id],
	})

	if (rest.isLoading) {
		return <p>Can't wait</p> // error: react/no-unescaped-entities
	}
	return <p>{data.name}</p>
}

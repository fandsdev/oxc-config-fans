import { QueryClient, useQuery } from '@tanstack/react-query'

export function useUser(id: string): unknown {
	const client = new QueryClient()
	client.clear()
	const { data, ...rest } = useQuery({
		queryFn: () => fetch(`/users/${id}`),
		queryKey: ['user'],
	})
	return { data, rest }
}

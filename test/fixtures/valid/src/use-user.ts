import { useQuery } from '@tanstack/react-query'

export function useUserName(id: string): string {
	const { data, isLoading } = useQuery({
		queryFn: async () => {
			const response = await fetch(`/users/${id}`)
			return response.text()
		},
		queryKey: ['user', id],
	})
	return isLoading ? 'Loading' : (data ?? 'Unknown')
}

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAll } from '../services/users'

export const useUsers = () => {
  const result = useQuery({
    queryKey: ['users'],
    queryFn: getAll,
    refetchOnWindowFocus: false
  })

  return {
    users: result.data,
    isPending: result.isPending
  }
}



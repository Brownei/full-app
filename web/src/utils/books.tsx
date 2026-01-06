import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'redaxios'
import type { Book, CreateBookInput, UpdateBookInput } from '../types/book'

export const DEPLOY_URL = 'http://localhost:3000'

// Query options for all books
export const booksQueryOptions = () =>
  queryOptions({
    queryKey: ['books'],
    queryFn: () =>
      axios
        .get<Array<Book>>(DEPLOY_URL + '/api/books')
        .then((r) => r.data)
        .catch(() => {
          throw new Error('Failed to fetch books')
        }),
  })

// Query options for single book
export const bookQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ['books', id],
    queryFn: () =>
      axios
        .get<Book>(DEPLOY_URL + '/api/books/' + id)
        .then((r) => r.data)
        .catch(() => {
          throw new Error('Failed to fetch book')
        }),
  })

// Create book mutation
export const useCreateBookMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (book: CreateBookInput) =>
      axios
        .post<Book>(DEPLOY_URL + '/api/books', book)
        .then((r) => r.data),
    onSuccess: () => {
      // Invalidate books list to refetch
      queryClient.invalidateQueries({ queryKey: ['books'] })
    },
  })
}

// Update book mutation
export const useUpdateBookMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...updates }: UpdateBookInput) =>
      axios
        .put<Book>(DEPLOY_URL + '/api/books/' + id, updates)
        .then((r) => r.data),
    onSuccess: (data) => {
      // Invalidate both list and individual book queries
      queryClient.invalidateQueries({ queryKey: ['books'] })
      queryClient.invalidateQueries({ queryKey: ['books', data.id] })
    },
  })
}

// Delete book mutation
export const useDeleteBookMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) =>
      axios.delete(DEPLOY_URL + '/api/books/' + id),
    onSuccess: () => {
      // Invalidate books list
      queryClient.invalidateQueries({ queryKey: ['books'] })
    },
  })
}

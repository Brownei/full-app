import { createFileRoute } from '@tanstack/react-router'
import type { UpdateBookInput } from '../../types/book'
import { booksDb } from '../../data/books'

export const Route = createFileRoute('/api/books/$id')({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        console.info(`Fetching book by id=${params.id}... @`, request.url)
        const book = booksDb.getById(params.id)

        if (!book) {
          return Response.json(
            { error: 'Book not found' },
            { status: 404 }
          )
        }

        return Response.json(book)
      },

      PUT: async ({ request, params }) => {
        console.info(`Updating book id=${params.id}... @`, request.url)
        try {
          const body = (await request.json()) as Partial<UpdateBookInput>
          const updatedBook = booksDb.update(params.id, body)

          if (!updatedBook) {
            return Response.json(
              { error: 'Book not found' },
              { status: 404 }
            )
          }

          return Response.json(updatedBook)
        } catch (e) {
          console.error(e)
          return Response.json(
            { error: 'Invalid request body' },
            { status: 400 }
          )
        }
      },

      DELETE: async ({ request, params }) => {
        console.info(`Deleting book id=${params.id}... @`, request.url)
        const success = booksDb.delete(params.id)

        if (!success) {
          return Response.json(
            { error: 'Book not found' },
            { status: 404 }
          )
        }

        return Response.json({ success: true }, { status: 200 })
      },
    },
  },
})

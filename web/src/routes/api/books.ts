import { createFileRoute } from '@tanstack/react-router'
import type { Book, CreateBookInput } from '../../types/book'
import { booksDb } from '../../data/books'

export const Route = createFileRoute('/api/books')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        console.info('Fetching books... @', request.url)
        const books = booksDb.getAll()
        return Response.json(books)
      },

      POST: async ({ request }) => {
        console.info('Creating book... @', request.url)
        try {
          const body = (await request.json()) as CreateBookInput

          // Validation
          if (!body.title || !body.author || !body.year) {
            return Response.json(
              { error: 'Missing required fields: title, author, year' },
              { status: 400 }
            )
          }

          const newBook = booksDb.create(body)
          return Response.json(newBook, { status: 201 })
        } catch (e) {
          console.error(e)
          return Response.json(
            { error: 'Invalid request body' },
            { status: 400 }
          )
        }
      },
    },
  },
})

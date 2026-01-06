import type { Book } from '../types/book'

// In-memory storage (easily replaceable with DB later)
let books: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    year: 1925,
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    year: 1960,
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    year: 1949,
  },
]

let nextId = 4

// CRUD operations
export const booksDb = {
  getAll: () => books,

  getById: (id: string) => books.find((b) => b.id === id),

  create: (book: Omit<Book, 'id'>) => {
    const newBook: Book = {
      ...book,
      id: String(nextId++),
    }
    books.push(newBook)
    return newBook
  },

  update: (id: string, updates: Partial<Omit<Book, 'id'>>) => {
    const index = books.findIndex((b) => b.id === id)
    if (index === -1) return null
    books[index] = { ...books[index], ...updates }
    return books[index]
  },

  delete: (id: string) => {
    const index = books.findIndex((b) => b.id === id)
    if (index === -1) return false
    books.splice(index, 1)
    return true
  },
}

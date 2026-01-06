import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import {
  Box,
  Button,
  Heading,
  Table,
  VStack,
  useDisclosure,
} from '@chakra-ui/react'
import { booksQueryOptions } from '~/utils/books'
import { CreateBookModal } from '~/components/CreateBookModal'

export const Route = createFileRoute('/books/')({
  component: BooksIndexComponent,
})

function BooksIndexComponent() {
  const booksQuery = useSuspenseQuery(booksQueryOptions())
  const createModal = useDisclosure()

  return (
    <Box>
      <VStack align="stretch" gap={4}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Heading size="lg">Book Dashboard</Heading>
          <Button colorScheme="blue" onClick={createModal.onOpen}>
            Add New Book
          </Button>
        </Box>

        <Table.Root variant="outline" size="lg">
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>Title</Table.ColumnHeader>
              <Table.ColumnHeader>Author</Table.ColumnHeader>
              <Table.ColumnHeader>Year</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {booksQuery.data.map((book) => (
              <Table.Row key={book.id}>
                <Table.Cell fontWeight="medium">{book.title}</Table.Cell>
                <Table.Cell>{book.author}</Table.Cell>
                <Table.Cell>{book.year}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </VStack>

      <CreateBookModal
        isOpen={createModal.open}
        onClose={createModal.onClose}
      />
    </Box>
  )
}

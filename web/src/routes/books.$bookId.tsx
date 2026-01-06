import { useSuspenseQuery } from '@tanstack/react-query'
import {
  ErrorComponent,
  createFileRoute,
  useNavigate,
} from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import {
  Box,
  Button,
  Heading,
  Text,
  VStack,
  HStack,
  useDisclosure,
} from '@chakra-ui/react'
import { NotFound } from '~/components/NotFound'
import { bookQueryOptions, useDeleteBookMutation } from '~/utils/books'
import { EditBookModal } from '~/components/EditBookModal'
import { DeleteBookDialog } from '~/components/DeleteBookDialog'

export const Route = createFileRoute('/books/$bookId')({
  loader: async ({ context, params: { bookId } }) => {
    await context.queryClient.ensureQueryData(bookQueryOptions(bookId))
  },
  errorComponent: BookErrorComponent,
  component: BookComponent,
  notFoundComponent: () => {
    return <NotFound>Book not found</NotFound>
  },
})

export function BookErrorComponent({ error }: ErrorComponentProps) {
  return <ErrorComponent error={error} />
}

function BookComponent() {
  const params = Route.useParams()
  const navigate = useNavigate()
  const bookQuery = useSuspenseQuery(bookQueryOptions(params.bookId))
  const book = bookQuery.data

  const editModal = useDisclosure()
  const deleteDialog = useDisclosure()
  const deleteMutation = useDeleteBookMutation()

  const handleDelete = async () => {
    await deleteMutation.mutateAsync(book.id)
    deleteDialog.onClose()
    navigate({ to: '/books' })
  }

  return (
    <Box>
      <VStack align="stretch" gap={6}>
        <Box>
          <Heading size="xl" mb={2}>
            {book.title}
          </Heading>
          <Text fontSize="lg" color="gray.600">
            by {book.author}
          </Text>
          <Text fontSize="md" color="gray.500" mt={1}>
            Published: {book.year}
          </Text>
        </Box>

        <HStack gap={3}>
          <Button colorScheme="blue" onClick={editModal.onOpen}>
            Edit Book
          </Button>
          <Button colorScheme="red" onClick={deleteDialog.onOpen}>
            Delete Book
          </Button>
        </HStack>
      </VStack>

      <EditBookModal
        book={book}
        isOpen={editModal.open}
        onClose={editModal.onClose}
      />

      <DeleteBookDialog
        bookTitle={book.title}
        isOpen={deleteDialog.open}
        onClose={deleteDialog.onClose}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
      />
    </Box>
  )
}

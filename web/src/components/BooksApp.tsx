import { useState } from 'react'
import { useSuspenseQuery } from '@tanstack/react-query'
import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  VStack,
  HStack,
  useDisclosure,
} from '@chakra-ui/react'
import { booksQueryOptions, bookQueryOptions, useDeleteBookMutation } from '~/utils/books'
import { CreateBookModal } from './CreateBookModal'
import { EditBookModal } from './EditBookModal'
import { DeleteBookDialog } from './DeleteBookDialog'
import { useAuth } from '~/utils/auth'
import type { Book } from '~/types/book'

export function BooksApp() {
  const { logout, userEmail } = useAuth()
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null)
  const booksQuery = useSuspenseQuery(booksQueryOptions())
  const createModal = useDisclosure()
  const editModal = useDisclosure()
  const deleteDialog = useDisclosure()
  const deleteMutation = useDeleteBookMutation()

  const selectedBook = selectedBookId
    ? booksQuery.data.find((b) => b.id === selectedBookId)
    : null

  const handleDelete = async () => {
    if (!selectedBook) return
    await deleteMutation.mutateAsync(selectedBook.id)
    deleteDialog.onClose()
    setSelectedBookId(null)
  }

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Header */}
      <Box bg="white" borderBottom="1px" borderColor="gray.200" px={6} py={4}>
        <Flex justify="space-between" align="center">
          <Heading size="lg">Books Manager</Heading>
          <VStack align="flex-end" gap={1}>
            <Text fontSize="sm" color="gray.600">
              Logged in as: <Text as="span" fontWeight="bold">{userEmail}</Text>
            </Text>
            <Button size="sm" variant="outline" onClick={logout}>
              Logout
            </Button>
          </VStack>
        </Flex>
      </Box>

      {/* Main Content */}
      <Flex gap={6} p={6} maxW="1400px" mx="auto">
        {/* Left sidebar - Books list */}
        <Box
          w="300px"
          bg="white"
          borderRadius="md"
          borderRight="1px"
          borderColor="gray.200"
          p={4}
          maxH="calc(100vh - 200px)"
          overflowY="auto"
        >
          <VStack align="stretch" gap={4}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Heading size="md">Books</Heading>
              <Button
                size="sm"
                colorScheme="blue"
                onClick={createModal.onOpen}
              >
                Add
              </Button>
            </Box>

            <VStack align="stretch" gap={2}>
              {booksQuery.data.map((book) => (
                <Box
                  key={book.id}
                  p={3}
                  borderRadius="md"
                  bg={selectedBookId === book.id ? 'blue.100' : 'white'}
                  border="1px"
                  borderColor={selectedBookId === book.id ? 'blue.500' : 'gray.200'}
                  _hover={{ bg: 'gray.50' }}
                  cursor="pointer"
                  transition="all 0.2s"
                  onClick={() => setSelectedBookId(book.id)}
                >
                  <Text fontWeight={selectedBookId === book.id ? 'bold' : 'normal'} fontSize="sm">
                    {book.title}
                  </Text>
                  <Text fontSize="xs" color="gray.600">
                    {book.author}
                  </Text>
                </Box>
              ))}
            </VStack>
          </VStack>
        </Box>

        {/* Right side - Detail view */}
        <Box flex={1} bg="white" borderRadius="md" p={6}>
          {selectedBook ? (
            <VStack align="stretch" gap={6}>
              <Box>
                <Heading size="xl" mb={2}>
                  {selectedBook.title}
                </Heading>
                <Text fontSize="lg" color="gray.600">
                  by {selectedBook.author}
                </Text>
                <Text fontSize="md" color="gray.500" mt={1}>
                  Published: {selectedBook.year}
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
          ) : (
            <Box textAlign="center" py={12}>
              <Text color="gray.500" fontSize="lg">
                Select a book to view details
              </Text>
            </Box>
          )}
        </Box>
      </Flex>

      {/* Modals */}
      <CreateBookModal
        isOpen={createModal.open}
        onClose={createModal.onClose}
      />

      {selectedBook && (
        <>
          <EditBookModal
            book={selectedBook}
            isOpen={editModal.open}
            onClose={editModal.onClose}
          />

          <DeleteBookDialog
            bookTitle={selectedBook.title}
            isOpen={deleteDialog.open}
            onClose={deleteDialog.onClose}
            onConfirm={handleDelete}
            isLoading={deleteMutation.isPending}
          />
        </>
      )}
    </Box>
  )
}

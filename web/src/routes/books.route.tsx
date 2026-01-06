import { useSuspenseQuery } from '@tanstack/react-query'
import { Link, Outlet, createFileRoute } from '@tanstack/react-router'
import { Box, Flex, Heading, VStack, Text } from '@chakra-ui/react'
import { booksQueryOptions } from '~/utils/books'

export const Route = createFileRoute('/books')({
  loader: async ({ context }) => {
    // Pre-fetch books data in loader
    await context.queryClient.ensureQueryData(booksQueryOptions())
  },
  component: BooksComponent,
})

function BooksComponent() {
  const booksQuery = useSuspenseQuery(booksQueryOptions())

  return (
    <Flex gap={6} p={4}>
      {/* Left sidebar - Books list */}
      <Box w="300px" borderRight="1px" borderColor="gray.200" pr={4}>
        <Heading size="md" mb={4}>
          Books
        </Heading>
        <VStack align="stretch" gap={2}>
          {booksQuery.data.map((book) => (
            <Link
              key={book.id}
              to="/books/$bookId"
              params={{ bookId: book.id }}
              style={{ textDecoration: 'none' }}
            >
              {({ isActive }) => (
                <Box
                  p={3}
                  borderRadius="md"
                  bg={isActive ? 'blue.100' : 'white'}
                  _hover={{ bg: 'gray.50' }}
                  border="1px"
                  borderColor={isActive ? 'blue.500' : 'gray.200'}
                  cursor="pointer"
                  transition="all 0.2s"
                >
                  <Text fontWeight={isActive ? 'bold' : 'normal'} fontSize="sm">
                    {book.title}
                  </Text>
                  <Text fontSize="xs" color="gray.600">
                    {book.author}
                  </Text>
                </Box>
              )}
            </Link>
          ))}
        </VStack>
      </Box>

      {/* Right side - Detail view */}
      <Box flex={1}>
        <Outlet />
      </Box>
    </Flex>
  )
}

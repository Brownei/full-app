import { useState } from 'react'
import {
  Box,
  Button,
  Input,
  Field,
  VStack,
  Heading,
  Text,
  Container,
} from '@chakra-ui/react'

interface LoginProps {
  onLogin: (email: string, password: string) => void
  isLoading?: boolean
}

export function Login({ onLogin, isLoading = false }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      onLogin(email, password)
    }
  }

  return (
    <Container maxW="md" py={16}>
      <VStack gap={8} align="stretch">
        <Box textAlign="center">
          <Heading size="xl" mb={2}>
            Welcome
          </Heading>
          <Text color="gray.600">Sign in to access your books</Text>
        </Box>

        <form onSubmit={handleSubmit}>
          <VStack gap={4} align="stretch">
            <Field.Root required>
              <Field.Label>Email</Field.Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                disabled={isLoading}
              />
            </Field.Root>

            <Field.Root required>
              <Field.Label>Password</Field.Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                disabled={isLoading}
              />
            </Field.Root>

            <Button
              type="submit"
              colorScheme="blue"
              w="full"
              loading={isLoading}
              disabled={!email || !password || isLoading}
            >
              Sign In
            </Button>
          </VStack>
        </form>
      </VStack>
    </Container>
  )
}

import { Suspense, useState } from 'react'
import { Box, Spinner, Center } from '@chakra-ui/react'
import { Login } from './Login'
import { BooksApp } from './BooksApp'
import { AuthProvider, useAuth } from '~/utils/auth'

function AppContent() {
  const { isLoggedIn } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      await login(email, password)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box>
      {isLoggedIn ? (
        <Suspense
          fallback={
            <Center minH="100vh">
              <Spinner size="xl" />
            </Center>
          }
        >
          <BooksApp />
        </Suspense>
      ) : (
        <Login onLogin={handleLogin} isLoading={isLoading} />
      )}
    </Box>
  )
}

export function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

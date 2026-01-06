import { createContext, useContext, useState, ReactNode } from 'react'

interface AuthContextType {
  isLoggedIn: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  userEmail?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState<string>()

  const login = async (email: string, password: string) => {
    // Simulate login - replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsLoggedIn(true)
    setUserEmail(email)
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUserEmail(undefined)
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, userEmail }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

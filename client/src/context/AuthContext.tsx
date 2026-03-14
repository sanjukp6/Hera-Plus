import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface LocalUser {
  id: string
  email: string
}

interface AuthContextType {
  user: LocalUser | null
  session: unknown
  loading: boolean
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>
  signOut: () => Promise<void>
  isAuthenticated: boolean
}

const AUTH_STORAGE_KEY = 'heradx_auth_users'
const SESSION_STORAGE_KEY = 'heradx_auth_session'

function getStoredUsers(): Record<string, { email: string; password: string }> {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveUsers(users: Record<string, { email: string; password: string }>) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(users))
}

function getStoredSession(): LocalUser | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveSession(user: LocalUser | null) {
  if (user) {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(SESSION_STORAGE_KEY)
  }
}

function generateId(): string {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36)
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Restore session from localStorage
    const storedUser = getStoredSession()
    if (storedUser) {
      setUser(storedUser)
    }
    setLoading(false)
  }, [])

  const signUp = async (email: string, password: string) => {
    try {
      const users = getStoredUsers()
      const normalizedEmail = email.toLowerCase().trim()

      // Check if user already exists
      const existingUser = Object.values(users).find(u => u.email === normalizedEmail)
      if (existingUser) {
        return { error: new Error('An account with this email already exists') }
      }

      // Create new user
      const userId = generateId()
      users[userId] = { email: normalizedEmail, password }
      saveUsers(users)

      // Auto sign-in after signup
      const newUser: LocalUser = { id: userId, email: normalizedEmail }
      setUser(newUser)
      saveSession(newUser)

      return { error: null }
    } catch (err) {
      return { error: err instanceof Error ? err : new Error('Sign up failed') }
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      const users = getStoredUsers()
      const normalizedEmail = email.toLowerCase().trim()

      // Find user by email
      const entry = Object.entries(users).find(([, u]) => u.email === normalizedEmail)
      if (!entry) {
        return { error: new Error('Invalid email or password') }
      }

      const [userId, userData] = entry
      if (userData.password !== password) {
        return { error: new Error('Invalid email or password') }
      }

      const loggedInUser: LocalUser = { id: userId, email: normalizedEmail }
      setUser(loggedInUser)
      saveSession(loggedInUser)

      return { error: null }
    } catch (err) {
      return { error: err instanceof Error ? err : new Error('Sign in failed') }
    }
  }

  const signOut = async () => {
    setUser(null)
    saveSession(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        session: user ? { user } : null,
        loading,
        signUp,
        signIn,
        signOut,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

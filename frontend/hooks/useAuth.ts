"use client"

// Custom hook for authentication state and operations

import { useState, useCallback } from "react"
import { getCurrentUser } from "@/lib/context"
import type { User } from "@/lib/types"

interface UseAuthReturn {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, name: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(getCurrentUser())
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Mock API call - replace with actual API
      await new Promise((resolve) => setTimeout(resolve, 500))
      const mockUser = getCurrentUser()
      mockUser.email = email
      setUser(mockUser)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const signup = useCallback(async (email: string, name: string, password: string) => {
    setIsLoading(true)
    try {
      // Mock API call - replace with actual API
      await new Promise((resolve) => setTimeout(resolve, 500))
      const mockUser = getCurrentUser()
      mockUser.email = email
      mockUser.name = name
      setUser(mockUser)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    setIsLoading(true)
    try {
      // Mock API call - replace with actual API
      await new Promise((resolve) => setTimeout(resolve, 300))
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  }
}

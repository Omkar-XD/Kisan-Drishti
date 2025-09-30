"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"
import { mockAuth } from "@/lib/firebase"

interface User {
  uid: string
  phoneNumber: string
  displayName: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (phoneNumber: string, password: string) => Promise<void>
  signUp: (phoneNumber: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock auth state listener
    const unsubscribe = mockAuth.onAuthStateChanged((authUser) => {
      if (authUser) {
        setUser({
          uid: authUser.uid,
          phoneNumber: authUser.phoneNumber,
          displayName: authUser.displayName,
        })
      } else {
        setUser(null)
      }
      setLoading(false)
    })

    // Check for existing session in localStorage (mock persistence)
    const savedUser = localStorage.getItem("kisan-drishti-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)

    return unsubscribe
  }, [])

  const signIn = async (phoneNumber: string, password: string) => {
    try {
      const result = await mockAuth.signInWithEmailAndPassword(phoneNumber, password)
      const userData = {
        uid: result.user.uid,
        phoneNumber: result.user.phoneNumber,
        displayName: result.user.displayName,
      }
      setUser(userData)
      localStorage.setItem("kisan-drishti-user", JSON.stringify(userData))
    } catch (error) {
      throw new Error("Invalid phone number or password")
    }
  }

  const signUp = async (phoneNumber: string, password: string) => {
    try {
      const result = await mockAuth.createUserWithEmailAndPassword(phoneNumber, password)
      const userData = {
        uid: result.user.uid,
        phoneNumber: result.user.phoneNumber,
        displayName: result.user.displayName,
      }
      setUser(userData)
      localStorage.setItem("kisan-drishti-user", JSON.stringify(userData))
    } catch (error) {
      throw new Error("Failed to create account")
    }
  }

  const signOut = async () => {
    try {
      await mockAuth.signOut()
      setUser(null)
      localStorage.removeItem("kisan-drishti-user")
      localStorage.removeItem("kisan-drishti-chat-history")
    } catch (error) {
      throw new Error("Failed to sign out")
    }
  }

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

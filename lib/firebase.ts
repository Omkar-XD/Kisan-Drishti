// Firebase configuration - will use environment variables
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Mock Firebase functions for demo purposes
// In production, these would be actual Firebase SDK functions
export const mockAuth = {
  currentUser: null as any,
  signInWithEmailAndPassword: async (email: string, password: string) => {
    // Mock authentication
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            uid: "mock-user-id",
            phoneNumber: email, // Using email field for phone number
            displayName: "Farmer User",
          },
        })
      }, 1000)
    })
  },
  createUserWithEmailAndPassword: async (email: string, password: string) => {
    // Mock user creation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            uid: "mock-user-id",
            phoneNumber: email, // Using email field for phone number
            displayName: "New Farmer",
          },
        })
      }, 1000)
    })
  },
  signOut: async () => {
    return new Promise((resolve) => {
      setTimeout(resolve, 500)
    })
  },
  onAuthStateChanged: (callback: (user: any) => void) => {
    // Mock auth state listener
    const unsubscribe = () => {}
    return unsubscribe
  },
}

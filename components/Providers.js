"use client"
import { ThemeProvider } from "./theme-provider"
import { SessionProvider } from "next-auth/react"

export default function Providers({ children }) {
  return <ThemeProvider><SessionProvider>{children}</SessionProvider></ThemeProvider>
}

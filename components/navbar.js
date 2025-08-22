"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { ThemeToggle } from "./theme-toggle"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar() {
  const { data: session } = useSession()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-gradient-to-r from-blue-600 to-indigo-600 z-50 border-b border-border bg-background/70 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link
            href="/"
            className="text-2xl font-extrabold text-white tracking-wide hover:text-yellow-300 transition-colors"
          >
            My Product App
          </Link>
         

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/products">Products</NavLink>

            {session ? (
              <>
                <NavLink href="/add-product">Dashboard</NavLink>
                <button
                  onClick={() => signOut()}
                  className="bg-secondary text-secondary-foreground px-4 py-2 rounded-xl text-sm font-semibold hover:scale-105 hover:bg-secondary/90 transition-all shadow-sm"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="bg-gradient-to-r from-primary to-purple-500 text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-md hover:scale-105 transition-all"
              >
                Login
              </Link>
            )}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-foreground hover:text-primary p-2 rounded-lg transition-colors"
            >
              <svg
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-background border-t border-border shadow-md"
          >
            <div className="px-4 py-3 flex flex-col space-y-3">
              <NavLink href="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
              <NavLink href="/products" onClick={() => setMenuOpen(false)}>Products</NavLink>
              {session ? (
                <>
                  <NavLink href="/dashboard/add-product" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
                  <button
                    onClick={() => {
                      signOut()
                      setMenuOpen(false)
                    }}
                    className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-secondary/90 transition-colors"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="bg-gradient-to-r from-primary to-purple-500 text-white px-4 py-2 rounded-md text-sm font-medium shadow-md hover:scale-105 transition-all"
                >
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

// Reusable NavLink
function NavLink({ href, children, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="relative text-foreground px-2 py-1 text-sm font-medium hover:text-primary transition-colors after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full"
    >
      {children}
    </Link>
  )
}

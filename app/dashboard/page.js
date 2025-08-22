"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Navbar from "../../components/navbar"
import Footer from "../../components/footer"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  // Redirect to login if not authenticated
  if (status === "loading") {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-20 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (status === "unauthenticated") {
    router.push("/login")
    return null
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Dashboard</h1>
            <p className="text-lg text-muted-foreground">
              Welcome back, {session?.user?.name || session?.user?.email}! Manage your products from here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              href="/dashboard/add-product"
              className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow group"
            >
              <div className="text-primary text-4xl mb-4">+</div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                Add New Product
              </h3>
              <p className="text-muted-foreground">Create a new product listing for your catalog.</p>
            </Link>

            <Link
              href="/products"
              className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow group"
            >
              <div className="text-primary text-4xl mb-4">📦</div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                View Products
              </h3>
              <p className="text-muted-foreground">Browse and manage your existing product catalog.</p>
            </Link>

            <div className="bg-card p-6 rounded-lg border border-border opacity-75">
              <div className="text-muted-foreground text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">Analytics</h3>
              <p className="text-muted-foreground">View product performance and insights. (Coming Soon)</p>
            </div>
          </div>

          <div className="mt-12 bg-muted p-8 rounded-lg">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Quick Stats</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">6</div>
                <div className="text-muted-foreground">Total Products</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">5</div>
                <div className="text-muted-foreground">In Stock</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">1</div>
                <div className="text-muted-foreground">Out of Stock</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

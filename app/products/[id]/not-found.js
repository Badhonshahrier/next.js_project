import Link from "next/link"
import Navbar from "../../../components/navbar"
import Footer from "../../../components/footer"

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="py-16">
            <h1 className="text-4xl font-bold text-foreground mb-4">Product Not Found</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Sorry, the product you're looking for doesn't exist or has been removed.
            </p>
            <Link
              href="/products"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

"use client"
import { useEffect, useState } from "react"
import ProductCard from "../../../components/product-card"
import Navbar from "../../../components/navbar"
import Footer from "../../../components/footer"

export default function ProductsPage() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("http://localhost:3000/api/products")
        const data = await res.json()
        setProducts(data)
      } catch {
        setProducts([])
      }
    }
    fetchProducts()
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow p-8 bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Our Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

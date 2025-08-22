"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"

export default function ProductPage() {
  const params = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    fetch(`/api/products`)
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => p.id === Number(params.id))
        setProduct(found)
      })
  }, [params.id])

  if (!product) return <p className="text-center mt-10">Loading...</p>

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-6">{product.name}</h1>
      <img src={product.image} alt={product.name} className="w-full h-80 object-cover rounded-lg mb-6" />
      <p className="text-gray-700 mb-4">{product.description}</p>
      <p className="text-indigo-700 font-semibold text-lg mb-6">${product.price}</p>
      <button className="bg-indigo-600 text-white py-2 px-6 rounded hover:bg-indigo-700 transition">
        Add to Cart
      </button>
    </div>
  )
}

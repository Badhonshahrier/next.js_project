import Link from "next/link"

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 bg-white group">
      
      {/* Product Image */}
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={product.image || "https://via.placeholder.com/400x300"} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Price Tag */}
        <span className="absolute top-3 right-3 bg-yellow-400 text-gray-900 font-bold px-3 py-1 rounded-full shadow">
          ${product.price}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5 flex flex-col justify-between min-h-[250px]">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-800 group-hover:text-indigo-600 transition-colors mb-2">
            {product.name}
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            {product.description.length > 100
              ? product.description.slice(0, 100) + "..."
              : product.description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-4">
          <Link href={`/products/${product.id}`}>
            <button className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg shadow hover:from-blue-700 hover:to-indigo-700 transition-all">
              View Details
            </button>
          </Link>

          <button className="px-4 py-2 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

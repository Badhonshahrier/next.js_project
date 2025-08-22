"use client"
import Link from "next/link"


export default function LandingPage() {
    const sampleProducts = [
        {
            id: 1,
            name: "Shoe",
            description: "This is a premium quality Shoe that everyone loves.",
            price: 29,
            image: "https://i.ibb.co.com/7dKtX61p/download.jpg"
        },
        {
            id: 2,
            name: "Lehenga",
            description: "Lehenga comes with amazing features and durability.",
            price: 49,
            image: "https://i.ibb.co.com/BKvZ0QHw/images.jpg"
        },
        {
            id: 3,
            name: "Jeans",
            description: "Experience the best of Product C with high performance.",
            price: 99,
            image: "https://i.ibb.co.com/6RwMjC0x/download.jpg"
        },
        {
            id: 4,
            name: "Shirt",
            description: "Product D is your perfect companion for daily tasks.",
            price: 59,
            image: "https://i.ibb.co.com/c5JbWYd/download.jpg"
        },
        {
            id: 5,
            name: "Coart",
            description: "Elegant and efficient, Coart is a top choice.",
            price: 39,
            image: "https://i.ibb.co.com/svcH8q6H/download.jpg"
        }
    ];


    return (
        <div className="min-h-screen flex flex-col">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">

                        {/* Logo */}
                        <h1 className="text-2xl font-extrabold text-white tracking-wide hover:text-yellow-300 transition-colors">
                            My Product App
                        </h1>

                        {/* Menu */}
                        <div className="hidden md:flex space-x-6">
                            <Link
                                href="/"
                                className="text-white font-medium hover:text-yellow-300 transition-colors"
                            >
                                Home
                            </Link>
                            <Link
                                href="/products"
                                className="text-white font-medium hover:text-yellow-300 transition-colors"
                            >
                                Products
                            </Link>
                            <Link
                                href="/login"
                                className="bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-md hover:bg-yellow-300 transition-colors"
                            >
                                Login
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button className="text-white hover:text-yellow-300 focus:outline-none">
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>


            {/* Hero */}
            <section className="relative min-h-screen text-center py-28 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white overflow-hidden">
                {/* Background decoration */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

                <div className="relative z-10 max-w-3xl pt-45 mx-auto">
                    <h2 className="text-5xl font-extrabold mb-6 drop-shadow-lg">
                        Welcome to <span className="text-yellow-300">Our Store</span>
                    </h2>
                    <p className="text-xl mb-8 text-gray-100">
                        Discover amazing products, exclusive deals, and the best shopping experience!
                    </p>
                    <div className="flex justify-center space-x-4">
                        <a
                            href="/products"
                            className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-yellow-300 transition-all"
                        >
                            Shop Now
                        </a>
                        <a
                            href="/login"
                            className="bg-white/20 border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all"
                        >
                            Sign In
                        </a>
                    </div>
                </div>
            </section>

            {/* Product Highlights */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <h3 className="text-4xl font-extrabold text-center mb-12 text-gray-800">
                    🌟 Featured Products
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {sampleProducts.map((p) => (
                        <div
                            key={p.id}
                            className="group relative bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                        >
                            {/* Floating badge */}
                            <span className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-yellow-400 text-white text-xs px-3 py-1 rounded-full shadow-md">
                                Hot 🔥
                            </span>

                            {/* Product Image */}
                            <div className="h-40 rounded-xl mb-5 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                            </div>

                            <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                                {p.name}
                            </h4>
                            <p className="text-gray-600 mb-4 line-clamp-2">{p.description}</p>
                            <p className="text-lg font-semibold text-indigo-700 mb-6">${p.price}</p>

                            <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-all shadow-md">
                                View Details
                            </button>
                        </div>
                    ))}
                </div>
            </section>



            {/* Footer */}
            <footer className="bg-muted py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-primary mb-4">ProductHub</h3>
            <p className="text-muted-foreground mb-4">
              The ultimate product management solution for modern businesses. Streamline your workflow and boost
              productivity.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">© 2024 ProductHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
        </div>
    )
}

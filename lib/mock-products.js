// Mock product database - in a real app, this would be a proper database
const products = [
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    description:
      "Premium quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    price: 199.99,
    category: "Electronics",
    image: "/wireless-headphones.png",
    inStock: true,
    createdAt: new Date("2024-01-15").toISOString(),
  },
  {
    id: "2",
    name: "Ergonomic Office Chair",
    description:
      "Comfortable ergonomic office chair with lumbar support, adjustable height, and breathable mesh back. Ideal for long work sessions.",
    price: 299.99,
    category: "Furniture",
    image: "/ergonomic-office-chair.png",
    inStock: true,
    createdAt: new Date("2024-01-20").toISOString(),
  },
  {
    id: "3",
    name: "Smart Fitness Tracker",
    description:
      "Advanced fitness tracker with heart rate monitoring, GPS, sleep tracking, and 7-day battery life. Stay healthy and motivated.",
    price: 149.99,
    category: "Health & Fitness",
    image: "/fitness-tracker-lifestyle.png",
    inStock: false,
    createdAt: new Date("2024-01-25").toISOString(),
  },
  {
    id: "4",
    name: "Stainless Steel Water Bottle",
    description:
      "Insulated stainless steel water bottle that keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and eco-friendly.",
    price: 29.99,
    category: "Lifestyle",
    image: "/reusable-water-bottle.png",
    inStock: true,
    createdAt: new Date("2024-02-01").toISOString(),
  },
  {
    id: "5",
    name: "Mechanical Gaming Keyboard",
    description:
      "RGB backlit mechanical gaming keyboard with customizable keys, tactile switches, and anti-ghosting technology.",
    price: 129.99,
    category: "Electronics",
    image: "/gaming-keyboard.png",
    inStock: true,
    createdAt: new Date("2024-02-05").toISOString(),
  },
  {
    id: "6",
    name: "Organic Cotton T-Shirt",
    description:
      "Soft and comfortable organic cotton t-shirt available in multiple colors. Sustainable fashion for everyday wear.",
    price: 24.99,
    category: "Clothing",
    image: "/plain-cotton-tee.png",
    inStock: true,
    createdAt: new Date("2024-02-10").toISOString(),
  },
]

export function getAllProducts() {
  return products
}

export function getProductById(id) {
  return products.find((product) => product.id === id)
}

export function addProduct(productData) {
  const newProduct = {
    id: (products.length + 1).toString(),
    ...productData,
    createdAt: new Date().toISOString(),
    inStock: true,
  }
  products.push(newProduct)
  return newProduct
}

export function updateProduct(id, productData) {
  const index = products.findIndex((product) => product.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...productData }
    return products[index]
  }
  return null
}

export function deleteProduct(id) {
  const index = products.findIndex((product) => product.id === id)
  if (index !== -1) {
    const deletedProduct = products[index]
    products.splice(index, 1)
    return deletedProduct
  }
  return null
}

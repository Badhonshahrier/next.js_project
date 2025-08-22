let products = [
    { id: 1, name: "Shoe", description: "This is a premium quality Shoe that everyone loves.", price: 29, image: "https://i.ibb.co/7dKtX61p/download.jpg" },
    { id: 2, name: "Lehenga", description: "Lehenga comes with amazing features and durability.", price: 49, image: "https://i.ibb.co/BKvZ0QHw/images.jpg" },
    { id: 3, name: "Jeans", description: "Experience the best of Product C with high performance.", price: 99, image: "https://i.ibb.co/6RwMjC0x/download.jpg" },
    { id: 4, name: "Shirt", description: "Product D is your perfect companion for daily tasks.", price: 59, image: "https://i.ibb.co/c5JbWYd/download.jpg" },
    { id: 5, name: "Coart", description: "Elegant and efficient, Coart is a top choice.", price: 39, image: "https://i.ibb.co/svcH8q6H/download.jpg" }
];

export async function GET() {
    return new Response(JSON.stringify(products), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    })
}

export async function POST(req) {
    const body = await req.json()
    if (!body.name || !body.description || !body.price || !body.image) {
        return new Response(JSON.stringify({ error: "All fields required" }), { status: 400 })
    }
    const newProduct = { id: products.length + 1, ...body }
    products.push(newProduct)
    return new Response(JSON.stringify(newProduct), { status: 201, headers: { "Content-Type": "application/json" } })
}

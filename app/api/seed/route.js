import connectDB from "@/lib/db";
import Product from "@/models/Product";
 

export async function GET() {
    await connectDB();
    const products = await Product.find();
   await Product.deleteMany();
   await Product.insertMany([
    
   
  {
    title: "Black T-Shirt",
    description: "A comfortable black t-shirt",
    price: 19.99,
    image: "https://picsum.photos/seed/1/500/300",
    category: "T-Shirts",
  },
  {
    title: "White T-Shirt",
    description: "Classic white cotton t-shirt",
    price: 18.99,
    image: "https://picsum.photos/seed/2/500/300",
    category: "T-Shirts",
  },
  {
    title: "Blue Denim Jeans",
    description: "Slim fit blue denim jeans",
    price: 39.99,
    image: "https://picsum.photos/seed/3/500/300",
    category: "Jeans",
  },
  {
    title: "Black Hoodie",
    description: "Warm and stylish black hoodie",
    price: 49.99,
    image: "https://picsum.photos/seed/4/500/300",
    category: "Hoodies",
  },
  {
    title: "Red Polo Shirt",
    description: "Premium red polo shirt",
    price: 24.99,
    image: "https://picsum.photos/seed/5/500/300",
    category: "Shirts",
  },
  {
    title: "Sports Sneakers",
    description: "Lightweight running sneakers",
    price: 59.99,
    image: "https://picsum.photos/seed/6/500/300",
    category: "Shoes",
  },
  {
    title: "Leather Jacket",
    description: "Stylish leather jacket",
    price: 89.99,
    image: "https://picsum.photos/seed/7/500/300",
    category: "Jackets",
  },
  {
    title: "Casual Shorts",
    description: "Comfortable summer shorts",
    price: 22.99,
    image: "https://picsum.photos/seed/8/500/300",
    category: "Shorts",
  },
  {
    title: "Formal Shirt",
    description: "Elegant office wear shirt",
    price: 34.99,
    image: "https://picsum.photos/seed/9/500/300",
    category: "Shirts",
  },
  {
    title: "Gray Sweatpants",
    description: "Soft and comfortable sweatpants",
    price: 29.99,
    image: "https://picsum.photos/seed/10/500/300",
    category: "Pants",
  },
  {
    title: "Winter Coat",
    description: "Heavy-duty winter coat",
    price: 119.99,
    image: "https://picsum.photos/seed/11/500/300",
    category: "Jackets",
  },
  {
    title: "Baseball Cap",
    description: "Adjustable casual cap",
    price: 14.99,
    image: "https://picsum.photos/seed/12/500/300",
    category: "Accessories",
  },
  {
    title: "Running Shoes",
    description: "Professional running shoes",
    price: 79.99,
    image: "https://picsum.photos/seed/13/500/300",
    category: "Shoes",
  },
  {
    title: "Smart Watch",
    description: "Fitness tracking smartwatch",
    price: 149.99,
    image: "https://picsum.photos/seed/14/500/300",
    category: "Electronics",
  },
  {
    title: "Wireless Earbuds",
    description: "Noise cancelling earbuds",
    price: 69.99,
    image: "https://picsum.photos/seed/15/500/300",
    category: "Electronics",
  },
  {
    title: "Gaming Mouse",
    description: "RGB gaming mouse",
    price: 39.99,
    image: "https://picsum.photos/seed/16/500/300",
    category: "Electronics",
  },
  {
    title: "Laptop Backpack",
    description: "Waterproof laptop backpack",
    price: 44.99,
    image: "https://picsum.photos/seed/17/500/300",
    category: "Bags",
  },
  {
    title: "Travel Bag",
    description: "Large travel duffel bag",
    price: 54.99,
    image: "https://picsum.photos/seed/18/500/300",
    category: "Bags",
  },
  {
    title: "Sunglasses",
    description: "UV protected sunglasses",
    price: 19.99,
    image: "https://picsum.photos/seed/19/500/300",
    category: "Accessories",
  },
  {
    title: "Bluetooth Speaker",
    description: "Portable bluetooth speaker",
    price: 89.99,
    image: "https://picsum.photos/seed/20/500/300",
    category: "Electronics",
  },
  {
    title: "Coffee Mug",
    description: "Ceramic coffee mug",
    price: 12.99,
    image: "https://picsum.photos/seed/21/500/300",
    category: "Home",
  },
  {
    title: "Desk Lamp",
    description: "LED desk lamp",
    price: 29.99,
    image: "https://picsum.photos/seed/22/500/300",
    category: "Home",
  },
  {
    title: "Office Chair",
    description: "Ergonomic office chair",
    price: 199.99,
    image: "https://picsum.photos/seed/23/500/300",
    category: "Furniture",
  },
  {
    title: "Mechanical Keyboard",
    description: "RGB mechanical keyboard",
    price: 89.99,
    image: "https://picsum.photos/seed/24/500/300",
    category: "Electronics",
  },
  {
    title: "Water Bottle",
    description: "Insulated steel bottle",
    price: 16.99,
    image: "https://picsum.photos/seed/25/500/300",
    category: "Accessories",
  }

   ]);
   return   Response.json(  {message: "Products seeded successfully"} );}
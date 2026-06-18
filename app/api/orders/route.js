import connectDB from "@/lib/db";
import Order from "@/models/Order";

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const { customerName, phone, address, items, totalPrice } = body;

    if (!customerName || !phone || !address || !items?.length) {
      return new Response(JSON.stringify({ error: "Missing order data" }), { status: 400 });
    }

    const order = new Order({
      customerName,
      phone,
      address,
      items,
      totalPrice,
    });

    await order.save();

    return new Response(JSON.stringify({ orderId: order._id, message: "Order placed successfully" }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Order creation failed:", error);
    return new Response(JSON.stringify({ error: "Unable to create order" }), { status: 500 });
  }
}

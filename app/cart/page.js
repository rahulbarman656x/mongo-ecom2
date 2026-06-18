"use client";
import Link from "next/link";
import { useCart } from "../components/CartProvider";

export default function CartPage() {
  const { cartItems, totalItems, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Your Cart</h1>
            <p className="mt-2 text-slate-600">Review the items you plan to buy from the Jalpaiguri society marketplace.</p>
          </div>
          <Link href="/checkout" className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
            Checkout
          </Link>
        </div>

        {totalItems === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-lg">
            <p className="text-xl font-semibold text-slate-900">Your cart is empty</p>
            <p className="mt-3 text-slate-600">Add items from the marketplace to see them here.</p>
            <Link href="/" className="mt-6 inline-flex rounded-3xl bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700">
              Browse products
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 xl:grid-cols-[1.6fr_0.9fr]">
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item._id} className="rounded-3xl bg-white p-6 shadow-lg">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    {item.image && (
                      <img src={item.image} alt={item.title} className="h-32 w-32 rounded-3xl object-cover" />
                    )}
                    <div className="flex-1">
                      <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
                      <p className="mt-2 text-sm text-slate-500">{item.category}</p>
                      <p className="mt-3 text-lg font-semibold text-slate-900">${item.price.toFixed(2)}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="text-slate-700 hover:text-slate-900"
                          >
                            −
                          </button>
                          <span className="min-w-[2rem] text-center font-semibold text-slate-900">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="text-slate-700 hover:text-slate-900"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item._id)}
                          className="text-sm font-semibold text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="space-y-6 rounded-3xl bg-white p-6 shadow-lg">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Total items</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">{totalItems}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Order total</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">${totalPrice.toFixed(2)}</p>
              </div>
              <button
                type="button"
                onClick={clearCart}
                className="w-full rounded-3xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
              >
                Clear cart
              </button>
              <Link href="/checkout" className="block rounded-3xl bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700">
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

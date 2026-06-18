"use client";
import { useCart } from "./CartProvider";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      onClick={() => addToCart(product)}
      className="mt-6 inline-flex items-center justify-center rounded-3xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
    >
      Add to Cart
    </button>
  );
}

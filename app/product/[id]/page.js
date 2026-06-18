import Link from "next/link";
import connectDB from "../../../lib/db";
import Product from "../../../models/Product";
import AddToCartButton from "../../components/AddToCartButton";

export default async function ProductPage({ params }) {
  await connectDB();
  const product = await Product.findById(params.id).lean();

  if (!product) {
    return (
      <main className="min-h-screen bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-lg text-center">
          <h1 className="text-3xl font-bold text-slate-900">Product not found</h1>
          <p className="mt-4 text-slate-600">Please return to the marketplace to choose another item.</p>
          <Link href="/" className="mt-8 inline-block rounded-3xl bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700">
            Go back to home
          </Link>
        </div>
      </main>
    );
  }

  const productData = JSON.parse(JSON.stringify(product));

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">{productData.title}</h1>
            <p className="mt-2 text-slate-600">{productData.category || "Local product"}</p>
          </div>
          <Link href="/cart" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
            View Cart
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
            {productData.image && (
              <img
                src={productData.image}
                alt={productData.title}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <p className="text-sm uppercase tracking-[0.18em] text-blue-600">Jalpaiguri society market</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">{productData.title}</h2>
            <p className="mt-4 text-lg text-slate-700">{productData.description}</p>
            <div className="mt-6 flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4">
              <div>
                <p className="text-sm text-slate-500">Price</p>
                <p className="text-3xl font-bold text-slate-900">${productData.price}</p>
              </div>
            </div>
            <AddToCartButton product={productData} />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-10 shadow-lg sm:p-12">
        <h1 className="text-4xl font-bold text-slate-900">About Jalpaiguri Society Market</h1>
        <p className="mt-6 text-lg leading-8 text-slate-700">
          Welcome to the marketplace built for the Jalpaiguri society. Our goal is to support local sellers,
          connect neighbours, and create a trusted space for buying and selling everyday goods.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-2xl font-semibold text-slate-900">Community First</h2>
            <p className="mt-3 text-slate-600">
              We focus on building a friendly marketplace experience that brings the society together and helps
              small vendors thrive.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-2xl font-semibold text-slate-900">Local Goods</h2>
            <p className="mt-3 text-slate-600">
              Explore fresh products from around Jalpaiguri, including groceries, household items, and artisanal goods.
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-blue-50 p-8 text-slate-900">
          <h2 className="text-2xl font-semibold">Our Mission</h2>
          <p className="mt-3 text-slate-700 leading-7">
            Make shopping simple for society members while empowering local sellers with a clean, modern online storefront.
            This marketplace is built for trust, convenience, and the people of Jalpaiguri.
          </p>
        </div>
      </div>
    </main>
  );
}

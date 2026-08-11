import { Link } from "react-router-dom";
import { useMemo } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import ErrorMessage from "../components/ErrorMessage";

export default function Home() {
  const { products, loading, error } = useProducts();

  const featured = useMemo(() => products.slice(0, 8), [products]);
  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return Array.from(set).slice(0, 6);
  }, [products]);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 flex flex-col items-start gap-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight max-w-xl">
            Everyday essentials, delivered fast.
          </h1>
          <p className="text-brand-100 max-w-md">
            Discover curated products across every category — from tech to fashion — all in one place.
          </p>
          <Link
            to="/products"
            className="mt-2 inline-block bg-white text-brand-700 font-semibold px-6 py-3 rounded-lg hover:bg-brand-50 transition"
          >
            Shop now
          </Link>
        </div>
      </section>

      {/* Categories */}
      {!loading && !error && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-xl font-bold mb-4">Shop by category</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c}
                to={`/products?category=${encodeURIComponent(c)}`}
                className="px-4 py-2 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm capitalize hover:border-brand-500 hover:text-brand-600 transition"
              >
                {c.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Featured products</h2>
          <Link to="/products" className="text-sm text-brand-600 hover:underline">
            View all →
          </Link>
        </div>

        {error && <ErrorMessage message={error} />}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-100 dark:bg-gray-900 mt-8">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <h2 className="text-2xl font-bold mb-2">Ready to find your next favorite thing?</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Browse hundreds of products across dozens of categories.
          </p>
          <Link
            to="/products"
            className="inline-block bg-brand-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-brand-700 transition"
          >
            Browse products
          </Link>
        </div>
      </section>
    </div>
  );
}

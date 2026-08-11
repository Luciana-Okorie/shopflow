import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group border border-gray-200 dark:border-gray-800 rounded-xl p-3 bg-white dark:bg-gray-900 hover:shadow-lg hover:-translate-y-0.5 transition"
    >
      <div className="aspect-square overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 mb-3">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>
      <p className="text-xs uppercase tracking-wide text-gray-400">{product.category}</p>
      <h3 className="font-medium text-sm line-clamp-2 mt-1">{product.title}</h3>
      <div className="flex items-center justify-between mt-2">
        <span className="font-bold text-brand-600">${product.price}</span>
        <span className="text-sm text-yellow-500">★ {product.rating}</span>
      </div>
    </Link>
  );
}

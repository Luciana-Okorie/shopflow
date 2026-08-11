import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-extrabold text-brand-600 mb-4">404</h1>
      <p className="text-lg font-medium mb-2">Page not found</p>
      <p className="text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="inline-block px-6 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700"
      >
        Back to home
      </Link>
    </div>
  );
}

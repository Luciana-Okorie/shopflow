export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-bold text-brand-600 mb-2">ShopFlow</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            A modern shopping experience built with React, powered by real product data.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-sm">Shop</h4>
          <ul className="space-y-1 text-sm text-gray-500 dark:text-gray-400">
            <li>Products</li>
            <li>Categories</li>
            <li>New arrivals</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-sm">Support</h4>
          <ul className="space-y-1 text-sm text-gray-500 dark:text-gray-400">
            <li>Contact</li>
            <li>Shipping info</li>
            <li>Returns</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-gray-400 dark:text-gray-600 pb-6">
        © {new Date().getFullYear()} ShopFlow. Built for portfolio demo purposes.
      </div>
    </footer>
  );
}

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="text-center py-16">
      <p className="text-red-600 font-medium mb-2">Something went wrong</p>
      <p className="text-gray-500 text-sm mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-brand-600 text-white rounded-md text-sm hover:bg-brand-700"
        >
          Try again
        </button>
      )}
    </div>
  );
}

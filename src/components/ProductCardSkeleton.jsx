export default function ProductCardSkeleton() {
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-3">
      <div className="skeleton aspect-square mb-3" />
      <div className="skeleton h-3 w-1/3 mb-2" />
      <div className="skeleton h-4 w-full mb-2" />
      <div className="skeleton h-4 w-1/2" />
    </div>
  );
}

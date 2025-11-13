function SkeletonEventCard() {
  return (
    <div className="bg-[#1e1e1e] rounded-xl p-6 border border-[#2d2d2d] animate-pulse">
      {/* Title */}
      <div className="h-6 bg-gray-700 rounded w-3/4 mb-3"></div>

      {/* Description line 1 */}
      <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>

      {/* Description line 2 */}
      <div className="h-4 bg-gray-700 rounded w-2/3 mb-4"></div>

      {/* Date */}
      <div className="h-3 bg-gray-700 rounded w-1/4"></div>
    </div>
  );
}

export default SkeletonEventCard;

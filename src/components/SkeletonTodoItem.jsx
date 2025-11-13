function SkeletonTodoItem() {
  return (
    <div className="flex items-center gap-2 lg:gap-4 bg-[#1e1e1e] p-3 lg:p-4 rounded-xl border border-[#2d2d2d] animate-pulse">
      {/* Number */}
      <div className="w-6 h-4 bg-gray-700 rounded"></div>

      {/* Checkbox */}
      <div className="w-5 h-5 lg:w-6 lg:h-6 bg-gray-700 rounded"></div>

      {/* Text */}
      <div className="flex-1 h-4 lg:h-5 bg-gray-700 rounded"></div>

      {/* Delete button */}
      <div className="w-8 h-8 lg:w-9 lg:h-9 bg-gray-700 rounded-lg"></div>
    </div>
  );
}

export default SkeletonTodoItem;

function SkeletonChatItem() {
  return (
    <div className="p-3 rounded-lg bg-[#1e1e1e] border border-[#2d2d2d] animate-pulse">
      {/* Chat title */}
      <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>

      {/* Date */}
      <div className="h-3 bg-gray-700 rounded w-1/3"></div>
    </div>
  );
}

export default SkeletonChatItem;

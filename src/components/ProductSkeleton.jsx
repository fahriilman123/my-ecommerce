const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow p-4 animate-pulse">

      {/* image skeleton */}
      <div className="w-full h-40 bg-gray-200 rounded-lg"></div>

      {/* title skeleton */}
      <div className="mt-3 h-4 bg-gray-200 rounded w-3/4"></div>

      {/* price skeleton */}
      <div className="mt-2 h-4 bg-gray-200 rounded w-1/2"></div>

      {/* button skeleton */}
      <div className="mt-4 h-9 bg-gray-200 rounded"></div>

    </div>
  )
}

export default ProductSkeleton
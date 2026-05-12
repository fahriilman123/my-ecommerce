const ProductDetailSkeleton = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse">

      <div className="grid md:grid-cols-2 gap-8">

        {/* IMAGE */}
        <div className="w-full h-80 bg-gray-300 rounded-xl"></div>

        {/* INFO */}
        <div>
          <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/3 mb-4"></div>
          <div className="h-6 bg-gray-300 rounded w-1/4 mb-6"></div>

          <div className="space-y-2">
            <div className="h-4 bg-gray-300 rounded"></div>
            <div className="h-4 bg-gray-300 rounded"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6"></div>
          </div>

          <div className="mt-6 h-10 bg-gray-300 rounded-lg w-40"></div>
        </div>

      </div>

    </div>
  )
}

export default ProductDetailSkeleton
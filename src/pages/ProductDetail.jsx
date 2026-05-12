import { useParams } from "react-router-dom"
import useProductDetail from "../hooks/useProductDetail"
import { useState } from "react"
import ProductDetailSkeleton from "../components/ProductDetailSkeleton"
import ReviewList from "../components/ReviewList"
import useMe from "../hooks/useMe"
import { addToLocalCart } from "../utils/cartLocal"
import { toast } from "sonner"

const ProductDetail = () => {
  const { id } = useParams()
  const { data, isLoading, isError } = useProductDetail(id)
  const { data: user } = useMe()

  const [qty, setQty] = useState(1)
  const handleAddToCart = () => {
    addToLocalCart(
        user.id,
        {
            id: data.id,
        },
        qty
    )
    toast.success("Successfully added to cart")
  }

  if (isLoading) return <ProductDetailSkeleton />
  if (isError) return <p className="p-4">Error...</p>   
  if (!data) return null

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

        <div className="grid md:grid-cols-2 gap-8">

            {/* IMAGE */}
            <img
            src={data.thumbnail}
            alt={data.title}
            className="w-full rounded-xl"
            />

            {/* INFO */}
            <div>
            {/* TITLE */}
            <h1 className="text-2xl font-bold">{data.title}</h1>

            {/* CATEGORY & BRAND */}
            <div className="flex gap-2 mt-2 flex-wrap">
                <span className="bg-indigo-100 text-indigo-600 text-xs px-2 py-1 rounded capitalize">
                {data.category}
                </span>
            </div>

            {/* RATING */}
            <div className="flex items-center gap-2 mt-3">
                <span className="text-yellow-400">⭐</span>
                <span className="font-medium">{data.rating}</span>
            </div>

            {/* PRICE */}
            <p className="text-indigo-600 text-xl font-bold mt-4">
                ${data.price}
            </p>

            {/* DESCRIPTION */}
            <p className="mt-4 text-gray-700">
                {data.description}
            </p>

            {/* QUANTITY */}
            <div className="flex items-center gap-3 mt-6">
                <button
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                className="px-3 py-1 bg-gray-200 rounded-lg"
                >
                -
                </button>

                <span className="font-semibold">{qty}</span>

                <button
                onClick={() => setQty(qty + 1)}
                className="px-3 py-1 bg-gray-200 rounded-lg"
                >
                +
                </button>
            </div>

            {/* ADD TO CART */}
            <button 
                onClick={handleAddToCart}
                className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
                Add to Cart ({qty})
            </button>
            </div>

        </div>
        
        <ReviewList reviews={data.reviews}/>

    </div>
  )
}

export default ProductDetail
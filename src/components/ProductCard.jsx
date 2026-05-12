import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import useAddCart from "../hooks/useAddCart"
import { addToLocalCart } from "../utils/cartLocal"


const ProductCard = ({ product, user, isUserLoading }) => {
  const navigate = useNavigate()
  const { mutate, isPending} = useAddCart()
  const handleAddCart = (e) => {
    e.stopPropagation()
    if(!user){
      toast.error("Login first")
      navigate("/login")
      return
    }

    addToLocalCart(user.id, {
      id: product.id,
    })

    window.dispatchEvent(new Event("cartUpdated"))

    mutate(
      {
        userId: user.id,
        products: [
          {
            id: product.id,
            quantity: 1
          },
        ]
      },
      {
        onSuccess: () => {
          toast.success("Successfully added to cart")
        },
        onError: () => {
          toast.error("Failed added to cart")
        }
      }
    )
  }
  return (
    <div
      onClick={() => navigate(`/products/${product.id}`)}
      className="cursor-pointer bg-white rounded-2xl shadow hover:shadow-lg transition p-4"
    >
      <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4">

        <div className="relative">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-40 object-cover rounded-lg"
          />
          <span className="absolute top-2 left-2 bg-indigo-400 capitalize text-white text-xs px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
        

        <h3 className="mt-3 font-semibold text-gray-800 line-clamp-2">
          {`${product.title.slice(0,15)}...`}
        </h3>

        <p className="text-indigo-600 font-bold mt-3">
          ${product.price}
        </p>

        <button
          onClick={handleAddCart} 
          disabled={isPending || isUserLoading}
          className="mt-3 w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition">
          {isPending ? "Adding...." : "Add to cart"}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
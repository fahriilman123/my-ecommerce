import { useEffect, useState } from "react"
import useMe from "../hooks/useMe"
import {
  getLocalCart,
  increaseQty,
  decreaseQty,
  removeCartItem,
} from "../utils/cartLocal"
import axios from "axios"
import { toast } from "sonner"

const CartPage = () => {
  const { data: user } = useMe()

  const [cart, setCart] = useState([])
  const [products, setProducts] = useState([])
  const [selectedItems, setSelectedItems] = useState([])

  const userId = user?.id || "guest"

  const loadCart = async () => {
    const localCart = getLocalCart(userId)

    setCart(localCart)

    if (localCart.length === 0) {
      setProducts([])
      return
    }

    try {
      const requests = localCart.map((item) =>
        axios.get(
          `https://dummyjson.com/products/${item.id}`
        )
      )

      const responses = await Promise.all(requests)

      const merged = responses.map((res) => {
        const qtyItem = localCart.find(
          (item) => item.id === res.data.id
        )

        return {
          ...res.data,
          quantity: qtyItem.quantity,
        }
      })

      setProducts(merged)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    loadCart()

    window.addEventListener(
      "cartUpdated",
      loadCart
    )

    return () => {
      window.removeEventListener(
        "cartUpdated",
        loadCart
      )
    }
  }, [user])

  const handleSelectItem = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id)
        ? prev.filter(
            (itemId) => itemId !== id
          )
        : [...prev, id]
    )
  }

  const totalPrice = products.reduce(
    (acc, item) => {
      if (selectedItems.includes(item.id)) {
        return (
          acc +
          item.price * item.quantity
        )
      }

      return acc
    },
    0
  )

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      toast.error("Select product first")
      return
    }

    const updatedCart = cart.filter(
      (item) =>
        !selectedItems.includes(item.id)
    )

    localStorage.setItem(
      `cart_${userId}`,
      JSON.stringify(updatedCart)
    )

    window.dispatchEvent(
      new Event("cartUpdated")
    )

    toast.success("Checkout success")

    setSelectedItems([])
  }

  return (
    <div className="max-w-6xl mx-auto p-4">

      <h1 className="text-3xl font-bold mb-6">
        My Cart
      </h1>

      {products.length === 0 ? (
        <div className="text-center text-gray-500">
          Cart is empty
        </div>
      ) : (
        <div className="space-y-4">

          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow p-4 flex gap-4"
            >

              {/* CHECKBOX */}
              <input
                type="checkbox"
                checked={selectedItems.includes(
                  item.id
                )}
                onChange={() =>
                  handleSelectItem(item.id)
                }
                className="w-5 h-5 accent-indigo-600 mt-2"
              />

              {/* IMAGE */}
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-24 h-24 object-cover rounded-lg"
              />

              {/* INFO */}
              <div className="flex-1">

                <h2 className="font-semibold text-lg">
                  {item.title}
                </h2>

                <p className="text-indigo-600 font-bold mt-2">
                  ${item.price}
                </p>

                {/* QTY */}
                <div className="flex items-center gap-3 mt-3">

                  <button
                    onClick={() =>
                      decreaseQty(
                        userId,
                        item.id
                      )
                    }
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQty(
                        userId,
                        item.id
                      )
                    }
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    +
                  </button>

                </div>
              </div>

              {/* RIGHT */}
              <div className="flex flex-col justify-between items-end">

                <p className="font-bold">
                  $
                  {(
                    item.price *
                    item.quantity
                  ).toFixed(2)}
                </p>

                <button
                  onClick={() =>
                    removeCartItem(
                      userId,
                      item.id
                    )
                  }
                  className="text-red-500"
                >
                  Remove
                </button>

              </div>

            </div>
          ))}

          {/* TOTAL */}
          <div className="bg-white rounded-xl shadow p-4 mt-6">

            <div className="flex justify-between items-center">

              <h2 className="text-xl font-bold">
                Total
              </h2>

              <span className="text-2xl font-bold text-indigo-600">
                ${totalPrice.toFixed(2)}
              </span>

            </div>

            {/* CHECKOUT */}
            <button
              onClick={handleCheckout}
              className="mt-4 w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700"
            >
              Checkout
            </button>

          </div>

        </div>
      )}

    </div>
  )
}

export default CartPage
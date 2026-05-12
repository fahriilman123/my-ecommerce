import AppRoutes from "./routes"
import Navbar from "./components/Navbar"
import { useState, useEffect } from "react"
import Footer from "./components/Footer"
import { useLocation } from "react-router-dom"

import useMe from "./hooks/useMe"
import useCart from "./hooks/useCart"
import { getLocalCart, setLocalCart } from "./utils/cartLocal"

function App() {
  const [category, setCategory] = useState(null)
  const [search, setSearch] = useState("")

  const location = useLocation()
  const hideLayout = location.pathname === "/login"

  const { data: user, isLoading } = useMe()
  const { data: cartData } = useCart(user?.id)

  useEffect(() => {
    const userId = user?.id || "guest"

    const localCart = getLocalCart(userId)

    // kalau kosong → init
    if (localCart.length === 0) {
      if (user && cartData) {
        const products = cartData?.carts?.[0]?.products || []

        const formatted = products.map(item => ({
          id: item.id,
          quantity: item.quantity
        }))

        setLocalCart(userId, formatted)
      } else {
        setLocalCart(userId, [])
      }
    }
  }, [user, cartData])

  return (
    <div className="flex flex-col min-h-screen">

      {!hideLayout && (
        <Navbar
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
        />
      )}

      <div className="flex-1">
        <AppRoutes category={category} search={search} />
      </div>

      {!hideLayout && <Footer />}
    </div>
  )
}

export default App
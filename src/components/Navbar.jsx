import { Search, ShoppingCart, Menu, LogInIcon } from "lucide-react"
import useCategories from "../hooks/useCategories"
import useMe from "../hooks/useMe"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import useCart from "../hooks/useCart"
import { toast } from "sonner"
import { getLocalCart } from "../utils/cartLocal"
import { QueryClient, useQueryClient } from "@tanstack/react-query"

const Navbar = ({ setCategory, search, setSearch }) => {
  const { data: categories = [] } = useCategories()
  const { data: user, isLoading } = useMe()
  const { data: cartData } = useCart(user?.id)

  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [cartCount, setCartCount] = useState(0)

  // ambil dari local + update realtime
  useEffect(() => {
    if (!user && user !== null) return // nunggu loading

    const updateCart = () => {
      const userId = user?.id || "guest"
      const cart = getLocalCart(userId)
      setCartCount(cart.length)
    }
    
    window.addEventListener("cartUpdated", updateCart)

    updateCart()


    return () => {
      window.removeEventListener("cartUpdated", updateCart)
    }
  }, [user])

  // debounce search
  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim().length > 2) {
        setCategory(null)
        navigate("/")
      }
    }, 500)

    return () => clearTimeout(delay)
  }, [search, setCategory, navigate])

  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")
    toast.success("Logout success")
    queryClient.removeQueries(["me"])

    navigate("/login")
  }

  return (
    <div className="bg-indigo-600 text-white sticky top-0 w-full z-50">

      {/* TOP NAV */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">

        {/* HAMBURGER */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          <Menu />
        </button>

        {/* LOGO */}
        <div
          onClick={() => {
            setCategory(null)
            setSearch("")
            navigate("/")
          }}
          className="hidden md:block text-2xl font-bold cursor-pointer"
        >
          My Store
        </div>

        {/* SEARCH */}
        <div className="flex flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product"
            className="w-full px-4 py-2 rounded-l-md text-black outline-none"
          />
          <button className="bg-white px-4 rounded-r-md flex items-center justify-center">
            <Search className="text-indigo-600" size={18} />
          </button>
        </div>

        {/* CART */}
        <div onClick={() => navigate("/cart")}className="ml-4 cursor-pointer relative">
          <ShoppingCart size={24} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        </div>

        {/* LOGIN / USER */}
        <div className="ml-2">
          {isLoading ? (
            <div className="text-sm">...</div>
          ) : user ? (
            <div className="flex items-center gap-2">
              <img
                src={user.image}
                alt="user"
                className="w-8 h-8 rounded-full"
              />

              <span className="hidden md:block text-sm">
                {user.firstName}
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded-md text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-indigo-400 px-4 py-2 rounded-md flex items-center justify-center"
            >
              <LogInIcon size={18} />
            </button>
          )}
        </div>

      </div>

      {/* MOBILE CATEGORY */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />

          <div className="fixed top-0 left-0 h-full w-1/2 bg-indigo-700 text-white z-50 p-4 overflow-y-auto">

            <h2 className="text-2xl font-bold mb-2">
              All Categories
            </h2>

            <button
              onClick={() => {
                setCategory(null)
                setSearch("")
                setOpen(false)
                navigate("/")
              }}
              className="block mb-2"
            >
              All
            </button>

            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => {
                    setCategory(cat.slug)
                    setSearch("")
                    setOpen(false)
                    navigate("/")
                  }}
                  className="block px-3 py-2 rounded-md hover:bg-indigo-500 capitalize w-full text-left"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* DESKTOP CATEGORY */}
      <div className="hidden md:block bg-indigo-600">
        <div className="max-w-6xl mx-auto px-4 py-2 flex gap-4 overflow-x-auto text-sm whitespace-nowrap
          scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-indigo-600 scrollbar-thumb-rounded-full">

          <button
            onClick={() => {
              setCategory(null)
              setSearch("")
              navigate("/")
            }}
            className="px-3 py-1 bg-indigo-500 rounded-full"
          >
            All
          </button>

          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => {
                setCategory(cat.slug)
                setSearch("")
                navigate("/")
              }}
              className="shrink-0 px-3 py-1 rounded-full hover:bg-indigo-500 capitalize"
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Navbar
import { useState } from "react"
import useLogin from "../../hooks/useLogin"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

const LoginForm = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
  })

  const navigate = useNavigate()

  const { mutate, isPending, isError, error } = useLogin()

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.username || !form.password) return

    mutate(form, {
      onSuccess: (res) => {
        toast.success("Login success")
        // simpan token
        localStorage.setItem("accessToken", res.accessToken)
        localStorage.setItem("refreshToken", res.refreshToken)

        navigate("/")
      },
      onError: () => {
        toast.error("Invalid credential")
      }
    })
  }

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md">

      <h2 className="text-2xl font-bold text-center text-indigo-600">
        Login
      </h2>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">

        {/* USERNAME */}
        <input
          type="text"
          name="username"
          placeholder="Username: "
          value={form.username}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        {/* PASSWORD */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {isPending ? "Loading..." : "Login"}
        </button>

        <p
          onClick={() => navigate("/")}
          className="text-center text-sm text-gray-500 mt-4 cursor-pointer hover:text-indigo-600"
        >
          ← back to home
        </p>

      </form>

    </div>
  )
}

export default LoginForm
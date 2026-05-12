import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import ProductDetail from "../pages/ProductDetail";
import Login from "../pages/Login";
import Cart from "../pages/Cart";

const AppRoutes = ({category, search}) => {
    return (
        <Routes>
            <Route path="/" element={<Home category={category} search={search}/>}></Route>
            <Route path="/products/:id" element={<ProductDetail />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/cart" element={<Cart />}></Route>
        </Routes>
    )
}

export default AppRoutes
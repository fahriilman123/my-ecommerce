import { api } from "./api";

export const getAllCategories = async() => {
    const res = await api.get("/products/categories")
    return res.data
}
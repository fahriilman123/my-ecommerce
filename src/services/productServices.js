import { api } from "./api";

export const getProducts = async(limit = 10, skip = 0, category, search) => {
    let url = `/products?limit=${limit}&skip=${skip}`
    if(search){
        url = `/products/search?q=${search}&limit=${limit}&skip=${skip}`
    }
    else if(category){
        url = `/products/category/${category}?limit=${limit}&skip=${skip}`
    }
    const res = await api.get(url)
    return res.data
}

export const getProductsById = async(id) => {
    const res = await api.get(`https://dummyjson.com/products/${id}`)
    return res.data
}
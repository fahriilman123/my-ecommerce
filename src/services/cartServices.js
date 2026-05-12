import { api } from "./api";

export const getUserCart = async(userId) => {
    const res = await api.get(`/carts/user/${userId}`)
    return res.data
}

export const addToCart = async(data) => {
    const res = await api.post('carts/add', data)
    return res.data
}
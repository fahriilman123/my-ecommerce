const getKey = (userId) => `cart_${userId}`

export const getLocalCart = (userId = "guest") => {
    const data = localStorage.getItem(getKey(userId))
    return data ? JSON.parse(data) : []
}

export const setLocalCart = (userId = "guest", data) => {
    localStorage.setItem(getKey(userId), JSON.stringify(data))

    window.dispatchEvent(new Event("cartUpdated"))
}

export const addToLocalCart = (userId = "guest",product, qty = 1    ) => {
    const cart = getLocalCart(userId)

    const exiting = cart.find((item) => item.id === product.id)

    if(exiting){
        exiting.quantity += qty
    } else {
        cart.push({...product, quantity:qty})
    }

    setLocalCart(userId, cart)
}

export const increaseQty = (userId, productId) => {
    const cart = getLocalCart(userId)

    const item = cart.find((item) => item.id === productId)

    if(item) {
        item.quantity += 1
    }

    setLocalCart(userId, cart)
}

export const decreaseQty = (userId, productId) => {
    let cart = getLocalCart(userId)

    const item = cart.find((item) => item.id === productId)

    if(item) {
        item.quantity -= 1
    }

    cart = cart.filter((item) => item.quantity > 0)

    setLocalCart(userId, cart)
}


export const removeCartItem = (userId, productId) => {
    const cart = getLocalCart(userId)

    const filtered = cart.filter((item) => item.id !== productId)

    setLocalCart(userId, filtered)
}

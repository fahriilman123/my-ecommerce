import { useMutation } from "@tanstack/react-query";
import { addToCart } from "../services/cartServices";

const useAddCart = () => {
    return useMutation({
        mutationFn: addToCart
    })
}

export default useAddCart
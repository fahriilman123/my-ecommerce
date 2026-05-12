import { useQuery } from "@tanstack/react-query";
import { getUserCart } from "../services/cartServices";

const useCart = (userId) => {
    return useQuery({
        queryKey: ["cart", userId],
        queryFn: () => getUserCart(userId),
        enabled: !!userId,
        retry: false,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
    })
}

export default useCart
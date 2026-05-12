import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productServices";

const useProducts = (limit, skip, category, search) => {
    return useQuery({
        queryKey: ["products", limit, skip, category, search],
        queryFn: () => getProducts(limit, skip, category, search),
        retry: false,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
    })
}

export default useProducts
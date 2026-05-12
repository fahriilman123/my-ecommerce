import { useQuery } from "@tanstack/react-query";
import { getProductsById } from "../services/productServices";

const useProductDetail = (id) => {
    return useQuery({
        queryKey: ["products", id],
        queryFn: () => getProductsById(id),
        enabled: !!id,
        retry:false,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
    })
}

export default useProductDetail
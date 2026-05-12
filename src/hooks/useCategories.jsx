import { useQuery } from "@tanstack/react-query";
import { getAllCategories } from "../services/caregoryServices";

const useCategories = () => {
    return useQuery({
        queryKey: ["categories"],
        queryFn: getAllCategories,
        retry: false,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
    })
}

export default useCategories
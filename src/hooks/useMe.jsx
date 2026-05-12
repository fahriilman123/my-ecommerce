import { useQuery } from "@tanstack/react-query";
import { getMe } from "../services/authServices";

const useMe = () => {
    const token = localStorage.getItem("accessToken")

    return useQuery({
        queryKey: ["me"],
        queryFn: getMe,
        retry: false,
        enabled: !!token,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
    })
}

export default useMe
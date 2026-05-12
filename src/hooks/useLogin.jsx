import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../services/authServices";

const useLogin = () => {
    return useMutation({
        mutationFn: loginUser
    })
}

export default useLogin
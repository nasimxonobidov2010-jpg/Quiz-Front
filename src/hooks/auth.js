import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"

const register = async ({ formData }) => {
    const response = await axios.post('http://localhost:3000/api/auth/register', formData)
    return response.data
}

export const useRegister = () => {
    const queryclient = useQueryClient()
    const registerMutation = useMutation({
        mutationFn: register,
        onSuccess: (data, vars) => {
            if (vars.onSuccess) {
                vars.onSuccess(data)
            }
            queryclient.invalidateQueries(['user'])
        },
        onError: (err, vars) => {
            if (vars.onError) {
                vars.onError(err)
            }
        }
    })
    return registerMutation
}

// ------------ login ---------------

const login = async ({ formData }) => {
    const response = await axios.post('http://localhost:3000/api/auth/login', formData)
    return response.data
}

export const useLogin = () => {
    const queryclient = useQueryClient()
    const loginMutation = useMutation({
        mutationFn: login,
        onSuccess: (data, vars) => {
            if (vars.onSuccess) {
                vars.onSuccess(data)
            }
            queryclient.invalidateQueries(['user'])
        },
        onError: (err, vars) => {
            if (vars.onError) {
                vars.onError(err)
            }
        }

    })
    return loginMutation
}
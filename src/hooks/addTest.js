import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import Cookies from 'js-cookie'

const token = Cookies.get('token')

const AddQuation = async ({ quizData }) => {
    const response = await axios.post('http://localhost:3000/api/quizzes', quizData, {
        headers: {
            Authorization: `bearer ${token}`
        }
    })
    return response.data
}

export const useAddQuation = () => {
    const queryclient = useQueryClient()
    const AddMutation = useMutation({
        mutationFn: AddQuation,
        onSuccess: (data, vars) => {
            vars.onSuccess(data)
            queryclient.invalidateQueries(['quiz'])
        },
        onError: (err, vars) => {
            vars.onError(err)
        },
    })
    return AddMutation
}

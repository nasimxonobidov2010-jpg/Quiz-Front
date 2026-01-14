import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import Cookies from 'js-cookie'

const token = Cookies.get('token')

const SumbitAnswer = async ({ sendAnswer }) => {
    const response = await axios.post('http://localhost:3000/api/quizzes/submit', sendAnswer, {
        headers: {
            Authorization: `bearer ${token}`
        }
    })

    return response.data
}

export const useSumbitAnswer = () => {
    const queryclient = useQueryClient()
    const SumbitAnswerMutation = useMutation({
        mutationFn: SumbitAnswer,
        onSuccess: (data, vars) => {
            if (vars.onSuccess) {
                vars.onSuccess(data)
            }
            queryclient.invalidateQueries(['quiz'])
        },
        onError: (err, vars) => {
            if (vars.onError) {
                vars.onError(err)
            }
        }

    })
    return SumbitAnswerMutation
}
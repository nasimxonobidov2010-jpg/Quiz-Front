import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import Cookies from 'js-cookie'

const token = Cookies.get('token')

const DeleteQuation = async () => {
    const response = await axios.delete('http://localhost:3000/api/quizzes', {
        headers: {
            Authorization: `bearer ${token}`
        }
    })
    return response.data
}

export const useDeleteQuiz = () => {
    const queryclient = useQueryClient()
    const deleteMutation = useMutation({
        mutationFn: DeleteQuation,
        onSuccess: (data, vars) => {
            vars.onSuccess(data)
            queryclient.invalidateQueries(['quiz'])
        },
        onError: (err, vars) => {
            vars.onError(err)
        }
    })
    return deleteMutation
}

// --------------- delete id -------------

const DeleteQuationId = async ({id}) => {
    const response = await axios.delete(`http://localhost:3000/api/quizzes/${id}`, {
        headers: {
            Authorization: `bearer ${token}`
        }
    })
    return response.data
}

export const useDeleteQuizId = () => {
    const queryclient = useQueryClient()
    const deleteIdMutation = useMutation({
        mutationFn: DeleteQuationId,
        onSuccess: (data, vars) => {
            vars.onSuccess(data)
            queryclient.invalidateQueries(['quiz'])
        },
        onError: (err, vars) => {
            vars.onError(err)
        }
    })
    return deleteIdMutation
}
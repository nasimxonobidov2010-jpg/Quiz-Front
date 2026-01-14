import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import Cookies from 'js-cookie'

const token = Cookies.get('token')
// ----------- update quiz -------

const update = async ({ quizData,id }) => {
    const response = await axios.put(`http://localhost:3000/api/quizzes/${id}`, quizData,
        {
            headers: {
                Authorization: `bearer ${token}`
            }
        }
    )
    return response.data
}

export const useUpdate = () => {
    const queryclient = useQueryClient()
    const updateMutation = useMutation({
        mutationFn: update,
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


    return updateMutation
}
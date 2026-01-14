import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import Cookies from 'js-cookie'

const token = Cookies.get('token')

const getAllQuation = async () => {
    const response = await axios.get('http://localhost:3000/api/quizzes',{
        headers: {
            Authorization: `bearer ${token}`
        }
    })
    return response.data
}

export const useGetAllQuation = () => {
    const {data, isLoading, error} = useQuery({
        queryKey: ['quiz'],
        queryFn: getAllQuation
    })
    return {data, isLoading, error}
}

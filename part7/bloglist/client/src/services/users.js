import axios from 'axios'
const baseUrl = '/api/users'

const api = axios.create()

export const getAll = async () => {

  const response = await api.get(baseUrl)
  return response.data
}

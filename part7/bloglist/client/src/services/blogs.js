import axios from 'axios'
const baseUrl = '/api/blogs'

const api = axios.create({
  timeout: 60000
})

let token = null

const setToken = newToken => {
  token = `Bearer ${newToken}`
}

const getAll = () => {
  const request = api.get(baseUrl)
  return request.then(response => response.data)
}

const create = async newBlog => {
  const config = {
    headers: { Authorization: token }
  }

  const response = await api.post(baseUrl, newBlog, config)
  return response.data
}

const update = async (id, updatedBlog) => {
  const response = await api.put(`${baseUrl}/${id}`, updatedBlog)

  return response.data
}

const remove = async (id) => {
  const config = {
    headers: { Authorization: token }
  }

  const response = await api.delete(`${baseUrl}/${id}`, config)

  return response.data
}

export default {
  setToken,
  getAll, create, update, remove
}

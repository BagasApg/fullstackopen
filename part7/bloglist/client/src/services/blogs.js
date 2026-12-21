import axios from 'axios'
const baseUrl = '/api/blogs'

const api = axios.create({
  // timeout: 60000
})

let token = null

export const setToken = newToken => {
  token = `Bearer ${newToken}`
}

export const getAll = () => {
  const request = api.get(baseUrl)
  return request.then(response => response.data)
}

export const create = async newBlog => {
  const config = {
    headers: { Authorization: token }
  }

  const response = await api.post(baseUrl, newBlog, config)
  return response.data
}

export const update = async (updatedBlog) => {
  const config = {
    headers: { Authorization: token }
  }
  // console.log(token)
  const response = await api.put(`${baseUrl}/${updatedBlog.id}`, updatedBlog, config)

  return response.data
}

export const remove = async (id) => {
  const config = {
    headers: { Authorization: token }
  }

  const response = await api.delete(`${baseUrl}/${id}`, config)

  return response.data
}

export const addComment = async (updatedBlog) => {
  const response = await api.post(`${baseUrl}/${updatedBlog.id}/comments`, updatedBlog)

  console.log(response)
}

export default {
  setToken,
  getAll, create, update, remove,
  addComment
}

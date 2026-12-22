const STORAGE_KEY = 'loggedBlogAppUser'

export const getUser = () => {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : null
}

export const saveUser = user => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export const removeUser = () => {
  window.localStorage.removeItem(STORAGE_KEY)
}

export default {
  getUser, saveUser, removeUser
}

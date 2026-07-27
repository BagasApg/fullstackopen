const Blog = require('../models/blog')
const User = require('../models/user')

const initialBlogs = [
  {
    title: 'Bibendum, et, tempus ultricies pharetra volutpat et tellus sed vestibulum ac nec.',
    author: 'Nilou',
    url: 'bibendum.com',
    likes: 12,
  },
  {
    title: 'Praesent vulputate, finibus nunc, dictumst erat proin tristique eget ipsum porttitor nulla. Metus.',
    author: 'Sakuta',
    url: 'praesent.gen.com',
    likes: 7,
  },
]

const initialUsers = [
  {
    name: 'Sakuta Azusagawa',
    username: 'sakutanlaz',
    password: 'Sakuta111'
  },
  {
    name: 'Nilou Nazari',
    username: 'nilouasaaz',
    password: 'Nilou111'
  },
]

const blogsInDb = async () => {
  const blogs = await Blog.find({})
  return blogs.map(blog => blog.toJSON())
}

const usersInDb = async () => {
  const users = await User.find({})
  return users.map(user => user.toJSON())
}

module.exports = {
  initialBlogs, blogsInDb,
  initialUsers, usersInDb
}

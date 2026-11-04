const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')

usersRouter.get('/', async (request, response) => {
  const users = await User
    .find({})
    .populate('blogs', { likes: 0, user: 0 })

  response.json(users)

})

usersRouter.post('/', async (request, response) => {
  const { name, username, password } = request.body

  if (!password || password.length < 3) {
    return response.status(400).json({ error: 'password must be 3 characters long' })
  }

  const saltRound = 10
  const passwordHash = await bcrypt.hash(password, saltRound)

  const user = new User({
    username,
    name,
    passwordHash
  })

  const savedUser = await user.save()

  response.status(201).json(savedUser)
})

module.exports = usersRouter

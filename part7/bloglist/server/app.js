const logger = require('./utils/logger')
const middleware = require('./utils/middleware')

const express = require('express')
const mongoose = require('mongoose')
const config = require('./utils/config')

const blogsRouter = require('./controller/blogs')
const usersRouter = require('./controller/users')
const loginRouter = require('./controller/login')

const app = express()

// SRV error
const dns = require('node:dns')
dns.setServers(['1.1.1.1', '8.8.8.8'])
//

mongoose.connect(config.MONGODB_URI, {
  family: 4,
  // bufferTimeoutMS: 120000,
  serverSelectionTimeoutMS: 5000
})
  .then(() => {
    console.log('connected to mongodb')
  })
  .catch((error) => {
    console.error('error connection to mongodb', error.message)
  })

app.use(express.json())


app.use(middleware.tokenExtractor)

app.use('/api/blogs', blogsRouter)
app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)

//
if (process.env.NODE_ENV === 'test') {
  const testingRouter = require('./controller/testing')

  app.use('/api/testing', testingRouter)
}

// app.use(middleware.unknownEndpoint)
app.use(express.static('dist'))
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})
app.use(middleware.errorHandler)

module.exports = app

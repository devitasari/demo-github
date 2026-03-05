require('dotenv').config()
const express = require('express')
const app = express()
const port = 3002
const mongoConnection = require('./configurations/mongoConnection') 
const routes = require('./routes')
const errorHandler = require('./middlewares/errorHandler')
const passport = require('./helpers/passport')

app.use(express.json())
app.use(express.urlencoded())
app.use(passport.initialize())
app.use(express.static('public'))

app.use('/', routes)
app.use(errorHandler)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello Wor!')
})

app.get('/t', (req, res) => {
  res.send('hiteshchauhan24')
})

app.get('/login', (req, res) => {
  res.send('Login Page')
})

app.get('/youtube', (req, res) => {
  res.send("<h2>Welcome to YouTube</h2><a href='https://www.youtube.com/'>Click Here</a>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})

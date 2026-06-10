const express = require('express')
const app = express()
const mongoose = require('mongoose')
const morgan = require('morgan')
require('dotenv').config()

const cors = require('cors')
const Person = require('./models/person')

const port = process.env.PORT || 3001

app.use(cors())
app.use(express.json())
app.use(morgan('tiny'))



morgan.token('body', (req) => {
  if (req.method === 'POST') return JSON.stringify(req.body)
})

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

// const getting all persons

app.get('/api/persons', (req, res) => {
  Person.find({}).then(persons => {
    res.json(persons)
  })
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})

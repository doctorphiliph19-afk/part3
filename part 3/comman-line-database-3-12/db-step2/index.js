require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const morgan = require('morgan')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Morgan logging (with request body for POST)
morgan.token('body', (req) => JSON.stringify(req.body))

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

// Environment variables
const PORT = process.env.PORT || 3001
const MONGODB_URI=process.env.MONGODB_URI

// MongoDB connection
mongoose.set('strictQuery', false)

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB')
  })
  .catch((error) => {
    console.log('❌ MongoDB connection error:', error.message)
  })

// Schema
const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

// Model
const Person = mongoose.model('Person', personSchema)

// ROUTES

// Home
app.get('/', (req, res) => {
  res.send('Phonebook backend running 🚀')
})

app.get('/api/persons', (req, res) => {
  Person.find({})
    .then(persons => {
      res.json(persons)
    })
    .catch(error => {
      console.error('Error fetching persons:', error)
      res.status(500).json({ error: 'failed to fetch persons' })
    })
})

// Get one person
app.get('/api/persons/:id', (req, res) => {
  Person.findById(req.params.id)
    .then(person => {
      if (person) {
        res.json(person)
      } else {
        res.status(404).end()
      }
    })
    .catch(error => {
      console.log(error)
      res.status(500).end();
    })
})

// POST (ADD PERSON — DUPLICATES ALLOWED)
app.post('/api/persons', (req, res) => {
  const { name, number } = req.body

  if (!name || !number) {
    return res.status(400).json({
      error: 'name or number missing'
    })
  }

  const person = new Person({
    name,
    number
  })

  person.save()
    .then(savedPerson => {
      res.status(201).json(savedPerson)
    })
    .catch(error => {
      console.log(error)
      res.status(500).json({ error: 'failed to save person' })
    })
})

// Unknown endpoint
app.use((req, res) => {
  res.status(404).json({ error: 'unknown endpoint' })
})



const addName = (event) => {
  event.preventDefault()

  const trimmedName = newName.trim()
  const trimmedNumber = newNumber.trim()

  if (!trimmedName || !trimmedNumber) {
    alert('Please enter both a name and a number')
    return
  }

  const nameObject = {
    name: trimmedName,
    number: trimmedNumber
  }

  nameService
    .create(nameObject)
    .then((returnedPerson) => {
      setPersons(persons.concat(returnedPerson))
      setNewName('')
      setNewNumber('')
    })
    .catch((error) => {
      console.error('Error adding person:', error)
      alert(
        `Could not add ${trimmedName}: ${
          error.response?.data || error.message
        }`
      )
    })
}

// app.delete('/api/persons/:id', (req, res) => {
//   Person.findByIdAndRemove(req.params.id)
//     .then(() => {
//       res.status(204).end()
//     })
//     .catch(error => {
//       console.log(error)
//       res.status(400).json({ error: 'malformatted id' })
//     })
// })

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})
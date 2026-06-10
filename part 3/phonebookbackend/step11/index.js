const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const path = require('path')

const PORT = Number(process.env.PORT) || 3001
const SECONDARY_PORT = Number(process.env.SECONDARY_PORT) || 5173


const app = express()

//  Middleware
app.use(cors()) // allow frontend to connect
app.use(express.json())

// Morgan (log POST body)
morgan.token('body', (req) => {
  return req.method === 'POST'
    ? JSON.stringify(req.body)
    : ''
})

app.use(
  morgan(':method :url :status :res[content-length] - :response-time ms :body')
)

// Data (temporary, in-memory)
let persons = [
  { id: 1, name: "Arto Hellas", number: "040-123456" },
  { id: 2, name: "Ada Lovelace", number: "39-44-5323523" },
  { id: 3, name: "Dan Abramov", number: "12-43-234345" },
  { id: 4, name: "Mary Poppendieck", number: "39-23-6423122" }
]

//  Helper
const generateId = () => {
  const maxId = persons.length > 0
    ? Math.max(...persons.map(p => p.id))
    : 0
  return maxId + 1
}

//  Routes

const getAllPersons = (req, res) => {
  res.json(persons)
}

const getPersonById = (req, res) => {
  const id = Number(req.params.id)
  const person = persons.find(p => p.id === id)

  if (person) {
    res.json(person)
  } else {
    res.status(404).end()
  }
}

const deletePersonById = (req, res) => {
  const id = Number(req.params.id)
  persons = persons.filter(p => p.id !== id)

  res.status(204).end()
}

const createPerson = (req, res) => {
  const body = req.body

  if (!body.name || !body.number) {
    return res.status(400).json({
      error: 'name or number is missing'
    })
  }

  const nameExists = persons.some(p => p.name === body.name)

  if (nameExists) {
    return res.status(400).json({
      error: 'name must be unique'
    })
  }

  const newPerson = {
    id: generateId(),
    name: body.name,
    number: body.number
  }

  persons = persons.concat(newPerson)

  res.status(201).json(newPerson)
}

// GET all
app.get(['/api/persons', '/persons'], getAllPersons)

// GET one
app.get(['/api/persons/:id', '/persons/:id'], getPersonById)

// DELETE
app.delete(['/api/persons/:id', '/persons/:id'], deletePersonById)

// POST (keep Step 6 validation)
app.post(['/api/persons', '/persons'], createPerson)

// INFO
app.get('/info', (req, res) => {
  res.send(`
    <p>Phonebook has info for ${persons.length} people</p>
    <p>${new Date()}</p>
  `)
})

// Serve static files from the frontend build
app.use(express.static(path.join(__dirname, 'dist')))

// Fallback route for React
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
})

// Start server on the main port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

// Also expose the same backend on a second port for local frontend/dev convenience.
if (SECONDARY_PORT !== PORT) {
  const secondaryServer = app.listen(SECONDARY_PORT, () => {
    console.log(`Server also running on port ${SECONDARY_PORT}`)
  })

  secondaryServer.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.log(`Port ${SECONDARY_PORT} already in use, keeping server on ${PORT}`)
      return
    }

    console.error(`Failed to listen on port ${SECONDARY_PORT}:`, error)
  })
}
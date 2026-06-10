const express = require('express')
const app = express()

app.use(express.json())

let persons = [
  { id: '1', name: 'Arto Hellas', number: '040-123456' },
  { id: '2', name: 'Ada Lovelace', number: '39-44-5323523' },
  { id: '3', name: 'Dan Abramov', number: '12-43-234345' },
  { id: '4', name: 'Mary Poppendieck', number: '39-23-6423122' }
]

// helper to generate a random id (large range)
const generateId = () => {
  return String(Math.floor(Math.random() * 1000000))
}

// GET all
app.get('/api/persons', (req, res) => {
  res.json(persons)
})

// GET info
app.get('/info', (req, res) => {
  res.send(`
    <p>Phonebook has info for ${persons.length} people</p>
    <p>${new Date()}</p>
  `)
})

// GET one
app.get('/api/persons/:id', (req, res) => {
  const person = persons.find((p) => p.id === req.params.id)
  if (!person) {
    return res.status(404).json({ error: 'Person not found' })
  }
  res.json(person)
})

// DELETE
app.delete('/api/persons/:id', (req, res) => {
  persons = persons.filter((p) => p.id !== req.params.id)
  res.status(204).end()
})

// POST with error handling
app.post('/api/persons', (req, res) => {
  const body = req.body

  if (!body.name || !body.number) {
    return res.status(400).json({
      error: 'name or number is missing'
    })
  }

  const nameExists = persons.some(person => person.name === body.name)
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
})

const PORT = 3001

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

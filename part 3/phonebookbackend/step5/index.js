const express = require('express')
const app = express()

app.use(express.json())

let persons = [
  { id: '1', name: 'Arto Hellas', number: '040-123456' },
  { id: '2', name: 'Ada Lovelace', number: '39-44-5323523' },
  { id: '3', name: 'Dan Abramov', number: '12-43-234345' },
  { id: '4', name: 'Mary Poppendieck', number: '39-23-6423122' }
]

// getting all persons
app.get('/api/persons', (req, res) => {
  res.json(persons)
})

// getting persons info
app.get('/info', (req, res) => {
  res.send(`
    <p>Phonebook has info for ${persons.length} people</p>
    <p>${new Date()}</p>
  `)
})

// getting a single person
app.get('/api/persons/:id', (req, res) => {
  const person = persons.find((p) => p.id === req.params.id)
  if (!person) {
    return res.status(404).json({ error: 'Person not found' })
  }
  return res.json(person)
})

const generateId = () => {
  return String(Math.floor(Math.random() * 1000000))
}

// adding a new person
app.post('/api/persons', (req, res) => {
  const body = req.body
  const newPerson = { ...body, id: generateId() }
  persons = persons.concat(newPerson)
  res.status(201).json(newPerson)
})

// deleting a person
app.delete('/api/persons/:id', (req, res) => {
  const index = persons.findIndex((p) => p.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Person not found' })
  }
  persons.splice(index, 1)
  return res.status(204).end()
})

app.listen(3001, () => {
  console.log('Server running on port 3001')
})
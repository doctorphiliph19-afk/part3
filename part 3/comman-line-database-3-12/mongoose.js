const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

const password = process.argv[2]
const name = process.argv[3]
const number = process.argv[4]

const url =
  `mongodb+srv://philiph:${password}@cluster0.3azzgcs.mongodb.net/phonebook?retryWrites=true&w=majority`

console.log('connecting to MongoDB...')

mongoose.connect(url)

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

// IF name & number are given → ADD PERSON
if (name && number) {
  const person = new Person({
    name,
    number,
  })

  person.save()
    .then(result => {
      console.log(`added ${result.name} number ${result.number}`)
      mongoose.connection.close()
    })
    .catch(error => {
      console.log('error saving person:', error.message)
    })

// ELSE → LIST ALL PERSONS
} else {
  Person.find({})
    .then(result => {
      console.log('phonebook:')
      result.forEach(person => {
        console.log(`${person.name} ${person.number}`)
      })
      mongoose.connection.close()
    })
    .catch(error => {
      console.log('error fetching data:', error.message)
    })
}
const mongoose = require('mongoose')
const dns = require('dns')
require('dotenv').config()

// Workaround for "querySrv ESERVFAIL" on networks whose DNS server
// doesn't return SRV records for MongoDB Atlas.
dns.setServers(['8.8.8.8', '1.1.1.1'])

mongoose.set('strictQuery', false)

const url = process.env.MONGODB_URI

console.log('connecting to', url)

mongoose.connect(url, { family: 4 })
  .then(() => {
    console.log('connected to MongoDB')
  })
  .catch((error) => {
    console.log('error connecting to MongoDB:', error.message)
  })

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('Person', personSchema)
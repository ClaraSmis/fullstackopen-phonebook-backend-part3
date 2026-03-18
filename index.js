const express = require('express')
const app = express()
const morgan = require('morgan')
const cors = require ('cors')


app.use(express.json())
morgan.token('datasend', (req) => {
  return JSON.stringify(req.body)
})
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :datasend'))
app.use(cors())
app.use(express.static('dist'))
let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

app.get('/', (request, response) => {
    response.send('<p> /api/persons => all the phonebook </p> <p> /api/person/id => name and number of one person </p>')
})

app.get('/api/persons', (request, response)=> {
    response.json(persons)
})

app.get('/info' ,(request, response) => {
  const date = new Date()
  response.send(`<p> Phonebook has info for ${persons.length} people </p> <p> ${date}`)
})

app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(personcurr => personcurr.id === id)
  if (person)
  {
    response.json(person)
  }
  else
  {
    response.status(404).end()
  }
  
})

app.delete('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(personcurr => personcurr.id === id)
  
  if (person)
  {
    persons = persons.filter(personcurr => personcurr.id !== id)
    response.status(204).end()
  }
  else
  {
    response.status(404).end()
  }
})

app.post('/api/persons', (request, response) => {
  const person = request.body
  const newid = Math.floor(Math.random() * 100000)
  const exist = persons.some((personfilter) => personfilter.name.toLowerCase() === person.name.toLowerCase() )

  if(!person.name || !person.number)
  {
    response.status(400).json({
      error: 'Number or name missing'
    })
  }
  else if(exist)
  {
    response.status(400).json({
      error:'The name already exist in the phonebook'
    })
  }
  else
  {
    const persontoAdd = {
    ...person,
    id : newid.toString()
    }

    persons = persons.concat(persontoAdd)
    response.json(persontoAdd)
  }

  

})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
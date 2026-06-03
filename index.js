const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

let todos = []
let nextId = 1

app.get('/todos', (req, res) => {
  res.json(todos)
})

app.post('/todos', (req, res) => {
  const newTodo = {
    id: nextId++,
    text: req.body.text
  }
  todos.push(newTodo)
  res.json(newTodo)
})

app.delete('/todos/:id', (req, res) => {
  todos = todos.filter(todo => todo.id !== Number(req.params.id))
  res.json({ success: true })
})

app.listen(3000, () => {
  console.log('Server running on port 3000')
})

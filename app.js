const express = require('express')
const app = express()
const port = 3000
app.use(express.json())

// Logger middleware 
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleTimeString()}`)
  next()
})


let todos = [
  { id: 1, title: "Learn Express", done: false },
  { id: 2, title: "Build an API", done: false }
]
// routes 
app.get('/todos', (req, res) => {
  res.json(todos)
})

app.get('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id))
  if (!todo) return res.status(404).json({ message: 'Todo not found' })
  res.json(todo)
})
app.post('/todos', (req, res) => {
  const newTodo = {
    id: todos.length + 1,
    title: req.body.title,
    done: false
  }
  todos.push(newTodo)
  res.status(201).json(newTodo)
})


app.put('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id))
  if (!todo) return res.status(404).json({ message: 'Todo not found' })
  todo.title = req.body.title ?? todo.title
  todo.done = req.body.done ?? todo.done
  res.json(todo)
})

app.delete('/todos/:id', (req, res) => {
  const index = todos.findIndex(t => t.id === parseInt(req.params.id))
  if (index === -1) return res.status(404).json({ message: 'Todo not found' })
  todos.splice(index, 1)
  res.json({ message: 'Todo deleted' })
})


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})
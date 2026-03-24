import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <div class="todo-app">
    <h1>ToDo Agent</h1>
    <div class="input-section">
      <input type="text" id="todo-input" placeholder="Add a new task..." />
      <button id="add-btn">Add</button>
    </div>
    <ul id="todo-list"></ul>
  </div>
`

const todoInput = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const todoList = document.getElementById('todo-list')

let todos = JSON.parse(localStorage.getItem('todos')) || []

function renderTodos() {
  todoList.innerHTML = ''
  todos.forEach((todo, index) => {
    const li = document.createElement('li')
    li.className = todo.completed ? 'completed' : ''
    li.innerHTML = `
      <span>${todo.text}</span>
      <button class="delete-btn" data-index="${index}">Delete</button>
    `
    li.addEventListener('click', () => toggleComplete(index))
    li.querySelector('.delete-btn').addEventListener('click', (e) => {
      e.stopPropagation()
      deleteTodo(index)
    })
    todoList.appendChild(li)
  })
}

function addTodo() {
  const text = todoInput.value.trim()
  if (text) {
    todos.push({ text, completed: false })
    todoInput.value = ''
    saveTodos()
    renderTodos()
  }
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed
  saveTodos()
  renderTodos()
}

function deleteTodo(index) {
  todos.splice(index, 1)
  saveTodos()
  renderTodos()
}

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos))
}

addBtn.addEventListener('click', addTodo)
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTodo()
})

renderTodos()
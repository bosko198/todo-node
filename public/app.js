const API_URL = '/api/todos';
const listEl = document.getElementById('todo-list');
const formEl = document.getElementById('todo-form');
const titleEl = document.getElementById('title');
const descEl = document.getElementById('description');

// Fetch and render todos
async function loadTodos() {
  const res = await fetch(API_URL);
  const todos = await res.json();
  listEl.innerHTML = '';
  todos.forEach(renderTodo);
}

function renderTodo(todo) {
  const li = document.createElement('li');
  li.className = todo.completed ? 'completed' : '';
  li.innerHTML = `
    <span>
      <strong>${todo.title}</strong> - ${todo.description || ''}
    </span>
    <div>
      <button onclick="toggleTodo('${todo.id}', ${!todo.completed})">
        ${todo.completed ? 'Undo' : 'Complete'}
      </button>
      <button onclick="deleteTodo('${todo.id}')">Delete</button>
    </div>
  `;
  listEl.appendChild(li);
}

// Add new todo
formEl.addEventListener('submit', async e => {
  e.preventDefault();
  const newTodo = {
    title: titleEl.value,
    description: descEl.value,
    completed: false
  };
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newTodo)
  });
  titleEl.value = '';
  descEl.value = '';
  loadTodos();
});

// Toggle completion
async function toggleTodo(id, completed) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  });
  loadTodos();
}

// Delete todo
async function deleteTodo(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadTodos();
}

// Initial load
loadTodos();
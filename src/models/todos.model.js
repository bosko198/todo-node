import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, '..', 'data', 'todos.json');

// Helper to read JSON file
function readTodos() {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    // If file missing or invalid, default to empty array
    return [];
  }
}

// Helper to write JSON file
function writeTodos(todos) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(todos, null, 2), 'utf-8');
}

export default {
  getAll() {
    return readTodos();
  },
  getById(id) {
    const todos = readTodos();
    return todos.find(t => t.id === id) || null;
  },
  create(todo) {
    const todos = readTodos();
    todos.push(todo);
    writeTodos(todos);
    return todo;
  },
  update(id, updates) {
    const todos = readTodos();
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return null;
    const updated = { ...todos[idx], ...updates, id }; // preserve id
    todos[idx] = updated;
    writeTodos(todos);
    return updated;
  },
  remove(id) {
    const todos = readTodos();
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return false;
    todos.splice(idx, 1);
    writeTodos(todos);
    return true;
  }
};
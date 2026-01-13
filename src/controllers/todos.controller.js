import { v4 as uuidv4 } from 'uuid';
import model from '../models/todos.model.js';
import { validationResult } from 'express-validator';

// Format validation errors
function handleValidation(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return null;
}

export const listTodos = (req, res, next) => {
  try {
    const todos = model.getAll();
    res.json(todos);
  } catch (err) {
    next(err);
  }
};

export const getTodo = (req, res, next) => {
  try {
    const todo = model.getById(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

export const createTodo = (req, res, next) => {
  try {
    const validation = handleValidation(req, res);
    if (validation) return; // response already sent

    const { title, description = '', completed = false } = req.body;
    const newTodo = {
      id: uuidv4(),
      title,
      description,
      completed: Boolean(completed),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const saved = model.create(newTodo);
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
};

export const updateTodo = (req, res, next) => {
  try {
    const validation = handleValidation(req, res);
    if (validation) return;

    const { title, description, completed } = req.body;
    const updates = {
      ...(title !== undefined ? { title } : {}),
      ...(description !== undefined ? { description } : {}),
      ...(completed !== undefined ? { completed: Boolean(completed) } : {}),
      updatedAt: new Date().toISOString()
    };

    const updated = model.update(req.params.id, updates);
    if (!updated) return res.status(404).json({ error: 'Todo not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const deleteTodo = (req, res, next) => {
  try {
    const ok = model.remove(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Todo not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
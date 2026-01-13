import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  listTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo
} from '../controllers/todos.controller.js';

const router = Router();

// Validators
const idParamValidator = [
  param('id').isUUID().withMessage('Invalid id format (must be UUID)')
];

const createValidators = [
  body('title').isString().trim().notEmpty().withMessage('Title is required'),
  body('description').optional().isString(),
  body('completed').optional().isBoolean()
];

const updateValidators = [
  body('title').optional().isString().trim().notEmpty(),
  body('description').optional().isString(),
  body('completed').optional().isBoolean()
];

// Routes
router.get('/', listTodos);
router.get('/:id', idParamValidator, getTodo);
router.post('/', createValidators, createTodo);
router.put('/:id', idParamValidator.concat(updateValidators), updateTodo);
router.delete('/:id', idParamValidator, deleteTodo);

export default router;
const express = require('express');
const { body } = require('express-validator');
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

router.use(protect); // all task routes are protected

const taskValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('dueDate').notEmpty().withMessage('Due date is required'),
  body('priority')
    .optional()
    .isIn(['Low', 'Medium', 'High'])
    .withMessage('Priority must be Low, Medium, or High'),
  body('status')
    .optional()
    .isIn(['Pending', 'In Progress', 'Completed'])
    .withMessage('Status must be Pending, In Progress, or Completed'),
];

router.get('/stats/summary', getTaskStats);
router.get('/', getTasks);
router.post('/', taskValidation, validateRequest, createTask);
router.get('/:id', getTaskById);
router.put('/:id', taskValidation, validateRequest, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;

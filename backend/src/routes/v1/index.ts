// Rutas API v1
import { Router } from 'express';

const router = Router();

// Student routes
router.get('/students', (req, res) => {
  res.json({ message: 'Get all students' });
});

// Course routes
router.get('/courses', (req, res) => {
  res.json({ message: 'Get all courses' });
});

// Payment routes
router.get('/payments', (req, res) => {
  res.json({ message: 'Get all payments' });
});

// Enrollment routes
router.get('/enrollments', (req, res) => {
  res.json({ message: 'Get all enrollments' });
});

export default router;

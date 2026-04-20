import { Router } from 'express';
import studentsRouter from './v1/students';

const router = Router();

router.use('/students', studentsRouter);

export default router;

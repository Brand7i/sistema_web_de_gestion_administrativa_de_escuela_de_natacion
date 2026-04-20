// Ejemplo controlador de estudiantes
import { Request, Response } from 'express';

export class StudentController {
  static getAll(req: Request, res: Response) {
    res.json({ message: 'Getting all students' });
  }

  static getById(req: Request, res: Response) {
    res.json({ message: 'Getting student by ID' });
  }

  static create(req: Request, res: Response) {
    res.status(201).json({ message: 'Student created' });
  }

  static update(req: Request, res: Response) {
    res.json({ message: 'Student updated' });
  }

  static delete(req: Request, res: Response) {
    res.json({ message: 'Student deleted' });
  }
}

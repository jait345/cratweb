import { Router } from 'express';
import { projectController } from '../controllers/project.controller';
import { protect } from '../middleware/auth';

const router = Router();

// Todas las rutas de proyectos están protegidas
router.use(protect);

router.get('/', projectController.getAll);
router.get('/:id', projectController.getById);
router.post('/', projectController.create);
router.put('/:id', projectController.update);
router.delete('/:id', projectController.delete);

export default router;

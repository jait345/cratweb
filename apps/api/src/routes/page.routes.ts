import { Router } from 'express';
import { pageController } from '../controllers/page.controller';
import { protect } from '../middleware/auth';

const router = Router();

// Todas las rutas de páginas están protegidas
router.use(protect);

router.get('/', pageController.getAll);
router.get('/:id', pageController.getById);
router.get('/:id/export', pageController.export);
router.get('/:id/preview', pageController.preview);
router.post('/', pageController.create);
router.put('/:id', pageController.update);
router.delete('/:id', pageController.delete);

export default router;

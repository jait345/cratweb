import { Router } from 'express';
import { pageController } from '../controllers/page.controller';

const router = Router();

router.get('/', pageController.getAll);
router.get('/:id', pageController.getById);
router.post('/', pageController.create);
router.put('/:id', pageController.update);
router.delete('/:id', pageController.delete);

export default router;

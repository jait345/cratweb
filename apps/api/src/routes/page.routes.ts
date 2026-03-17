import { Router } from 'express';
import { pageController } from '../controllers/page.controller';

const router = Router();

router.get('/', pageController.getAll);
router.get('/:id', pageController.getById);
router.get('/:id/export', (req, res, next) => pageController.export(req, res, next));
router.post('/', pageController.create);
router.put('/:id', pageController.update);
router.delete('/:id', pageController.delete);

export default router;

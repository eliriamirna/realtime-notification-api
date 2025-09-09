import { Router } from 'express';
import { notificar } from '../controllers/notificationController';

const router = Router();

router.post('/notificar', notificar);

export default router;
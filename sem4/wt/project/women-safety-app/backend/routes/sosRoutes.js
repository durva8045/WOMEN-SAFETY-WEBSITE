import { Router } from 'express';
import * as sosController from '../controllers/sosController.js';

const router = Router();

router.post('/', sosController.postSos);

export default router;

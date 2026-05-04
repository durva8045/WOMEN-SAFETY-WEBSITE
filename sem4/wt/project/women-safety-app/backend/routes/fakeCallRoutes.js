import { Router } from 'express';
import * as fakeCallController from '../controllers/fakeCallController.js';

const router = Router();

router.get('/', fakeCallController.getFakeCall);

export default router;

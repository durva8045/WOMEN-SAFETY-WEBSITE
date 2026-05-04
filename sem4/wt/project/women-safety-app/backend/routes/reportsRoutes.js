import { Router } from 'express';
import * as reportsController from '../controllers/reportsController.js';

const router = Router();

router.post('/', reportsController.createReport);
router.get('/', reportsController.getReports);

export default router;

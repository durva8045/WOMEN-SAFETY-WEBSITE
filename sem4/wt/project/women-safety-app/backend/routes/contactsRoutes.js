import { Router } from 'express';
import * as contactsController from '../controllers/contactsController.js';

const router = Router();

router.get('/', contactsController.getContacts);
router.post('/', contactsController.createContact);
router.put('/:id', contactsController.updateContact);
router.delete('/:id', contactsController.deleteContact);

export default router;

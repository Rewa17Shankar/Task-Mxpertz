import express from 'express';
import {
  bookAppointment,
  getAppointments,
  cancelAppointment,
  getAllAppointments
} from '../controllers/appointmentController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/book', authenticate, bookAppointment);
router.get('/', authenticate, getAppointments);
router.get('/all', authenticate, getAllAppointments);
router.put('/cancel/:id', authenticate, cancelAppointment);

export default router;

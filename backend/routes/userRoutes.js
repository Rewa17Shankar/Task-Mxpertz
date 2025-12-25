import express from 'express';
import {
  registerUser,
  loginUser,
  getAllPatients,
  getAllDoctors,
  getProfile
} from '../controllers/userController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', authenticate, getProfile);
router.get('/patients', authenticate, getAllPatients);
router.get('/doctors', authenticate, getAllDoctors);

export default router;

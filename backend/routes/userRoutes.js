import express from 'express';

import { login, logout, Register } from '../controller/usercontroller.js';

const router = express.Router();

router.route('/register').post(Register);
router.route('/login').post(login);
router.route('/logout').get(logout);


export default router;
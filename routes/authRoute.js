import express from 'express';
import { register } from '../controller/Register.js';
import { login } from '../controller/Login.js';
import { refresh } from '../controller/Refresh.js';

const router = express.Router();

// router.post("/",async (req, res) => {
//     res.sendStatus(404);
// });
router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refresh);

export default router;
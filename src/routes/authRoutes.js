import express from 'express';
import{ register,login,forgatepassword,verifyotp,changepassword} from '../Controller/authController.js';


const router = express.Router();


router.post('/register', register);
router.post('/login', login);
router.post('/forgetpassword', forgatepassword);
router.post('/verifyotp', verifyotp);
router.post('/changepassword', changepassword);
export default router;

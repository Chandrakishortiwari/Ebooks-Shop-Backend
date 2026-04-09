import express from 'express';
import { addCartItem, getCartByUser } from '../Controller/cartController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.post("/addcartiem", authenticateToken, addCartItem);
router.get("/getcartiem", authenticateToken, getCartByUser);

export default router;

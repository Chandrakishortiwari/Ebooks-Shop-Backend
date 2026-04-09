import express from 'express';
import { addbooks,deletebook,getallbook, updatebook } from '../Controller/booksController.js';

const router = express.Router();

router.post('/addbooks', addbooks);
router.get('/getbooks', getallbook);
router.put('/updatebook/:id',updatebook);
router.delete('/deletebook/:id',deletebook);

export default router;

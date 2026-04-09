import express from 'express';
import bodyParser from "body-parser";
import dotenv from 'dotenv';
import cors  from 'cors';
const app = express()
import connectDB from "./src/config/db.js";
connectDB();
import authRoutes from "./src/routes/authRoutes.js"
import booksRoute from "./src/routes/booksRoutes.js"
import cartRouter from "./src/routes/cartRoutes.js"
import morgan from 'morgan';
dotenv.config();
const port = process.env.PROT_NAME || 3000;




// parse application/json
app.use(bodyParser.json());

app.use(morgan("dev"));

app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/api/auth', authRoutes);
app.use('/api/books',booksRoute,)
app.use('/api/cart',cartRouter,)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
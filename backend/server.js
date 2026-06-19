import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import Product from "./models/product.js";
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Health check
app.get("/",(req,res)=>{
    res.send("server is ready");
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT,()=>{
        console.log(`server is live at http://localhost:${PORT}`)
    });
}).catch(error => {
    console.error(`Failed to connect to the database:`, error.message);
    process.exit(1);
});
import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import generationRoutes from './routes/api/generations.js';

dotenv.config({
    'path':'./.env'
})

const app = express();
const PORT=process.env.PORT || 8080

app.use(cors());
app.use(express.json());

connectDB()

app.use('/api/generations', generationRoutes);

app.get('/test' ,(req , res)=>{
    res.json({msg:"your server is running well sudhanshu Jha"})
} )

app.listen(PORT , ()=>{
    console.log("your server is running on the PORT " , PORT);
    
})

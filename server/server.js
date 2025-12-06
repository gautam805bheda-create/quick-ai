import express from 'express';
import cors from 'cors';    
import 'dotenv/config';
import { clerkMiddleware , requireAuth } from '@clerk/express'
import aiRouter from './routes/aiRoutes.js';
import connectClodinary from './configs/cloudinary.js';
import userRouter from './routes/userRoutes.js';

const app = express()

 await connectClodinary()

app.use(cors())
app.use(express.json())
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; connect-src 'self' http://localhost:3000; img-src * data: blob:; script-src 'self'; style-src 'self' 'unsafe-inline';"
  );
  next();
});
app.use(clerkMiddleware())

app.get('/', (req,res)=>res.send('Server is live!'))



app.use(requireAuth())
app.use('/api/ai', aiRouter)
app.use('/api/user', userRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log('Server is running on port',PORT);
})

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { connectDB } from "./config/db.js";
import authRoutes from './routes/user.js';
import tickets from './routes/tickets.js'

const app=express();
dotenv.config();

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}))


//Database Connection
await connectDB();

//API Route
app.use('/user',authRoutes);
app.use('/ticket',tickets);

//Test Route
app.get("/",(req,res)=>{
    res.send("Hello from Nodejs Server");
});


const PORT=process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log("Server is Running on Port 3000");
});

import dotenv from 'dotenv'
dotenv.config();
import express from 'express';
import colors from 'colors'
import morgan from 'morgan'
import connectDB from './config/db.js ';
import authRouter from './Routes/authRoute.js';
import cors from 'cors'

const port = process.env.PORT || 5000;
// Database
connectDB();


// rest object
const app = express();

// middleware

app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));
app.use(morgan('dev'))

app.use('/api/auth',authRouter);

// rest api
app.get('/',(req,res)=>{
res.send("<h1>Welcome to Ecommerce APplication</h1>")
});



// run 
app.listen(port, ()=>{
     console.log(`Server running on ${process.env.DEV_MODE} mode on port : ${port}`.blue.white)
})
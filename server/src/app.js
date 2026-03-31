const express= require('express');
require ('dotenv').config();
const authRoute= require('../src/Routes/auth.routes')
const userRoute = require('./Routes/user.route')
const cookieParser = require('cookie-parser');
const cors = require('cors')
const app=express();

const allowedOrigins= ["http://localhost:5173"]
app.use(express.json());
app.use(cookieParser())
app.use(cors({
    origin : allowedOrigins,
    credentials: true,
}))


app.use("/api/auth/",authRoute )
app.use("/api/user/" ,userRoute )


module.exports= app;
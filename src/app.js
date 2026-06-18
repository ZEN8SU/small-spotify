const express = require('express')
const app = express();
const cookieParser = require('cookie-parser')
const authRoutes = require('./Routes/auth.routes')
const musicRoutes = require('./Routes/music.routes')

// middlewares
app.use(express.json());
app.use(cookieParser());

// api's 
app.use('/api/auth',authRoutes);
app.use('/api/music' , musicRoutes)



module.exports = app
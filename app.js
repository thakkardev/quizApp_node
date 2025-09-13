const express = require("express")
const mongoose = require("mongoose")
const dotenv = require("dotenv")
const cors = require("cors");
const userRoutes = require("./routes/userRoutes")
const quizRoutes = require("./routes/quizRoutes")
const questionRoutes = require("./routes/questionRoutes")
dotenv.config({path:"./config/.env"})
const app = express()
app.use(express.json())
app.use(cors());
app.use('/api',userRoutes)
app.use('/api',quizRoutes)
app.use('/api',questionRoutes)
mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('MonogoDB Connected');
        app.listen(process.env.PORT,()=>{
            console.log(`Server Started ${process.env.PORT}`);
        })
    }).catch(err=>{
        console.error('Databases Connection Error:',err);
    });
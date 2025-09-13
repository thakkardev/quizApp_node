const mongoose = require("mongoose")

const quizSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    createdAt:{
        type:String,
        default:Date.now()
    },
    active:{
        type:String,
        enum: ['true', 'false'],
        default:'true'
    } 
})
module.exports=mongoose.model("quiz",quizSchema)
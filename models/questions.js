const mongoose = require("mongoose")
const { type } = require("os")
const questionSchema = new mongoose.Schema({
    quizId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'quiz'
    },
    question:{
        type:String,
        required:true
    },
    option1:{
        type:String,
        required:true
    },
    option2:{
        type:String,
        required:true
    },
    option3:{
        type:String,
        required:true
    },
    option4:{
        type:String,
        required:true
    },
    correctAns:{
        type:String,
        required:true
    }
})
module.exports=mongoose.model('question',questionSchema)
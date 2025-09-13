const quiz = require("../models/quizs")
const addQuiz = async (req, res) => {
    try {
        const { title, description, active } = req.body
        if (!title || title.trim() === "") {
            return res.status(400).json({ message: "title is required" })
        }
        if (!description || description.trim() === "") {
            return res.status(400).json({ message: "title is required" })
        }
        const quizDetails = await quiz.create({ title: title, description: description, active: active })
        res.status(201).json({ quizDetails })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const updateQuiz = async (req, res) => {
    try {
        const quizDetails = await quiz.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        if (!quizDetails) {
            res.status(404).json({ message: "quiz not found" })
        }
        res.status(200).json({ message: "quiz Updated Successfully", data: quizDetails })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const deleteQuiz = async (req, res) => {
    try {
        const quizDetails = await quiz.findByIdAndDelete(req.params.id)
        if (!quizDetails) {
            res.status(404).json({ message: "quiz not found" })
        }
        res.status(200).json({ message: "quiz Deleted Successfully", data: quizDetails })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const listAllQuiz = async (req,res) => {
    try {
        const quizs = await quiz.find()
        res.status(200).json({data:quizs})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

const listAllActiveQuiz = async (req,res) => {
    try {
        const exams = await quiz.find({active:true})
        res.status(200).json({data:exams})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

module.exports={addQuiz,updateQuiz,deleteQuiz,listAllQuiz,listAllActiveQuiz}
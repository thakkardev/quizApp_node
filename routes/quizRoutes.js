const express = require("express")
const router = express.Router()
const quizController =require("../controllers/quizController")
router.post("/addquiz",quizController.addQuiz)
router.put("/updatequiz/:id",quizController.updateQuiz)
router.delete("/deletequiz/:id",quizController.deleteQuiz)
router.get("/getallquiz",quizController.listAllQuiz)
router.get("/getallactivequiz",quizController.listAllActiveQuiz)
module.exports=router
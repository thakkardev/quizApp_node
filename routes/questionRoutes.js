const express = require("express")
const router = express.Router()
const questionController = require("../controllers/questionController")
router.post("/addquestion",questionController.addQuizQuestion)
router.put("/updatequestion/:id",questionController.updateQuizQuestion)
router.delete("/deletequestion/:id",questionController.deleteQuizQuestion)
router.get("/getquestion/:id",questionController.listAllQuizQuestionByQuizId)
module.exports=router
const user = require("../models/users")
const bcrypt = require("bcryptjs");
const signUp = async (req,res) => {
    try {
        const {firstName , email , password} = req.body
        const existingUser = await user.findOne({email})
        if(existingUser) {
            return res.status(400).json({message:"Email already exists"})
        }
        if(!firstName || firstName.trim()=== "")
        {
            return res.status(400).json({message:"first name is required"})
        }
        if(!email || email.trim()=== "")
        {
            return res.status(400).json({message:"email is required"})
        }
        if(!password || password.trim()=== "")
        {
            return res.status(400).json({message:"password is required"})
        }
        const userDetails = await user.create({firstName:firstName,email:email,password:await bcrypt.hash(password,10)})
        userDetails.password=undefined
        res.status(201).json({userDetails})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
const login = async (req,res) => {
    try {
        const { email , password} = req.body
        const existingUser = await user.findOne({email})
        if(!existingUser)
        {
            return res.status(404).json({message:"Invalid credentials"})
        }
        const isMatch = await bcrypt.compare(password,existingUser.password)
        if (!isMatch)
        { 
            return res.status(400).json({message:"Invalid credentials"})
        }
        existingUser.password = undefined;
        res.status(200).json({message:"Login Successfully",user:{id:existingUser._id,email:existingUser.email,firstName:existingUser.firstName}})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
module.exports={signUp,login}
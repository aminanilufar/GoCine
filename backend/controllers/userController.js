import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";


// ____User_Registeration______

export const registerUser = async (req,res) => {
    const {name, email, password} = req.body;

    const userExists = await User.findOne({email});
    if(userExists) return res.status(400).json({message: "Email already exists"});

    const hashedPass = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password : hashedPass,
    });
    res.json({message: "Registration successful"});
};

// _____User_Login______

export const loginUser = async(req,res) => {
    const {email, password} = req.body;

    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message:"Invalid Email or Password"});

    const validPass = await bcrypt.compare(password, user.password);
    if(!validPass) return res.status(400).json({message: "Invalid Username or Password"});

    const token = jwt.sign(
        {id: user._id, email: user.email},
        process.env.JWT_SECRET,
        {expiresIn: "7d"}
    );
    res.json({message: "Login Success", token});

};



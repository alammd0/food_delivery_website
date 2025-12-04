import express from "express";
import Auth from "../models/auth.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const createAccount = async (req, res) => {
    try {
        const { fullName, email, phone, password, role, confirmPassword } = req.body;

        if(!fullName || !email || !phone || !password || !role || !confirmPassword) {
            return res.status(400).json({
                message : "Please fill all the fields"
            })
        }

        // check duplicate email
        const findUser = await Auth.findOne({ email });
        if(findUser) {
            return res.status(400).json({
                message : "Email already exists"
            })
        }

        if(password !== confirmPassword) {
            return res.status(400).json({
                message : "Passwords do not match"
            })
        }

        // hashed password 
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await Auth.create({
            fullName : fullName,
            email : email,
            phone : phone,
            password : hashedPassword,
            role : role
        });

        return res.status(201).json({
            message : "User created successfully",
            user : newUser
        })
    }
    catch(err) {
        return res.status(400).json({
            message : err.message
        })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if(!email || !password) {
            return res.status(400).json({
                message : "Please fill all the fields"
            })
        }

        const user = await Auth.findOne({ email });
        if(!user){
            return res.status(404).json({
                message : "User not found"
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if(!isPasswordCorrect) {
            return res.status(400).json({
                message : "Password is incorrect"
            })
        }

        const payload = {
            id : user._id,
            fullName : user.fullName,
            role : user.role
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET);

        return res.status(200).json({
            message : "Login successful",
            token : token,
            user : {
                id : user._id,
                fullName : user.fullName,
                role : user.role,
                email : user.email,
                phone : user.phone
            }
        })

    }
    catch(err) {
        res.status(400).json({
            message : err.message
        })
    }
}

export const forgetPassword = async (req, res) => {
    try {
        const { email , newPassword, confirmNewPassword} = req.body;

        if(!email || !newPassword || !confirmNewPassword) {
            return res.status(400).json({
                message : "Please field all required inputs"
            })
        };

        const user = await Auth.findOne({ email });
        if(!user) {
            return res.status(404).json({
                message : "User not found"
            })
        }

        if(newPassword !== confirmNewPassword){
            return res.status(400).json({
                message : "Passwords do not match"
            })
        };

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        await user.save();

        return res.status(200).json({
            message : "Password updated successfully",
            user : {
                id : user._id,
                fullName : user.fullName,
                role : user.role,
                email : user.email,
                phone : user.phone
            }
        })
    }
    catch(err) {
        res.status(400).json({
            message : err.message
        })
    }
}
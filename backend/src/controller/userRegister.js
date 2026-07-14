import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import userModel from "../model/userModel.js"
import { config } from "../../config.js";

const userRegister = {};

userRegister.register = async (req, res) => {
    try{
        const{name,email,password,isVerified,loginAttemps,timeOut}= req.body;

        const existUser = await userModel.findOne({email});
        
        if(existUser){return res.status(400).json({message:"already exists"})};

        const passwordHashed = await bcrypt.hash(password, 10);

        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign({randomCode,name,email,password: passwordHashed,isVerified,loginAttemps,timeOut,},
            config.JWT.secret,
            {expiresIn:"15m"},
        )

        res.cookie("registrationCookie", token,{maxAge:15*60*1000});

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth:{ 
                user: config.email.user_email,
                pass: config.email.user_password
            }
        });

        const mailOption = {
            from: config.email.user_email,
            to: email,
            subject: "verificacion de cuenta",
            text: "utiliza este codigo" + randomCode + "para verificar vence en 15m",
        };

        transporter.sendMail(mailOption, (error, info) =>{
            if (error){
                console.log("error" + error)
                return res.status(500).json({message: "error sending email"});
            };

            return res.status(200).json({message: "email sent"})
        })
        return res.status(200).json({message: "email sent"})

    } catch(error){
        console.log("error"+error);
        return res.json(500).json({message: "internal server error"});
    }
};

userRegister.verifyCode = async (req,res) => {
    try{
        const {verificationCodeRequest} = req.body;

        const token = req.cookies.registrationCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret)

        const {randomCode:storedCode ,name,email,password,isVerified,loginAttemps,timeOut} = decoded;

        if (verificationCodeRequest !== storedCode){
            return res.status(400).json({message: "invalidCode"});
        }

        const newUser = userModel({
            name,email,password,isVerified: true,
        })

        await newUser.save()

        res.clearCookie("registrationCookie");

        return res.status(200).json({message: "user registered"})
    } catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "internal server error"})
    }
}

export default userRegister;
import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import { config } from "../../config.js";
import userModel from "../model/userModel.js";
const loginUser = {};

loginUser.login = async (req,res) => {
    try{
        const {email, password} = req.body;
        
        const userFound = await userModel.findOne({email});

        if(!userFound){
            return res.status(400).json({message: "user not found"})
        };

        if (userFound.timeOut && userFound.timeOut > Date.now()){
            return res.status(400).json({message: "blocked account"});
        }

        const isMatch = await bcrypt.compare(password,userFound.password);

        if(!isMatch){
            userFound.loginAttemps = (userFound.loginAttemps || 0)+ 1;

            if (userFound.loginAttemps >=5){
                userFound.timeOut = Date.now() + 5 * 20 * 1000;
                userFound.loginAttemps = 0;

                await userFound.save();

                return res.status(403).json({message: "too many attemps"})
            }

            await userFound.save();
            
            return res.status(401).json({message: "wrong password"})
        }

        userFound.loginAttemps = 0;
        userFound.timeOut = null;

        const token = jsonwebtoken.sign(
            {id: userFound._id, usertype:"user"},
            config.JWT.secret,
            {expiresIn: "30d"},
        )

        res.cookie("autCookie", token,{maxAge: 30*24*60*1000});

        return res.status(200).json({message:"login succesful"});
    }catch(error){
        console.log("error"+error);
        return res.status(500).json({message: "internal server error"});
    }
}

export default loginUser;
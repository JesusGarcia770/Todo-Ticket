import {Schema, model} from "mongoose";

const userSchema = new Schema({
    name:{type:String},
    email:{type:String},
    password:{type:String},
    isVerified:{type:Boolean},
    loginAttemps:{type:Number},
    timeOut:{type:Date},
})

export default model("user", userSchema)
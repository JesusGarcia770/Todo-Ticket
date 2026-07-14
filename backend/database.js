import mongoose from "mongoose";
import { config } from "./config.js";

mongoose.connect(config.db.uri);

const connection = mongoose.connection;

connection.once("open",()=>{console.log("db connected")})

connection.on("disconnected",()=>{console.log("db is disconnected")})

connection.on("error",(error)=>{console.log("error found"+ error)})
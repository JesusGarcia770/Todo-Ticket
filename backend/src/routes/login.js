import express from "express";
import userLogin from "../controller/loginUser.js"

const router = express.Router();

router.route("/")
    .post(userLogin.login);


export default router;
import express from "express";
import userRegister from "../controller/userRegister.js"

const router = express.Router();

router.route("/")
    .post(userRegister.register);

router.route("/verifyCode")
    .post(userRegister.verifyCode);

export default router;
import userModel from "../model/userModel.js";

const userController ={};

userController.get = async (req,res) => {
    try{
    const users = await userModel.find();
    return res.status(200).json(users)
}catch(error){
    console.log("error"+ error);
    return res.status(500).json({message:"internal server error"})
}
}

export default userController;
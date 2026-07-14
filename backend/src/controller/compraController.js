import { Await } from "react-router";
import compraBoletos from "../model/compraBoletos.js";

const compraController ={};

compraController.get = async (req,res) => {
    try{
    const compra = await compraBoletos.find();
    return res.status(200).json(compra)
}catch(error){
    console.log("error"+ error);
    return res.status(500).json({message:"internal server error"})
}
}

compraController.postCompra = async (req,res) =>{
    try{
        const {customerId,quantity,purcahseDate,total,paymentStatus,transaccionId} = req.body;

        const newCompra = new compraBoletos({customerId,quantity,purcahseDate,total,paymentStatus,transaccionId});
        await newCompra.save();
        return res.status(200).json({message: "compra Saved"});
    }catch(error){
        console.log("error"+ error)
        return res.status(500).json({message: "internal server error"});
    }
};

compraController.putCompra = async (req,res) =>{
    try{
    const {customerId,quantity,purcahseDate,total,paymentStatus,transaccionId} = req.body;
    await compraBoletos.findByIdAndUpdate(req.params._id,{customerId,quantity,purcahseDate,total,paymentStatus,transaccionId},{new:true})
    return res.status(200).json({message: "compra updated"})
    } catch (error){
    console.log("error" + error) 
    return res.status(500).json({message:"internal server error"})
    }
}

compraController.delete = async (req,res) =>{
    try{
        const deleteCompra = compraBoletos.findByIdAndDelete(req.params._id)

        if(!deleteCompra){
            return res.status(404).json({message: "not Found"});
        }

        return res.status(200).json({message: "compra deleted"});
    }catch(error){
        console.log("error"+ error);
        return res.status(500).json("internal server error")
    }
}

export default compraController;
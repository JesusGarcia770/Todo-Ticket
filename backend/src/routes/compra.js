import express from "express";
import compraController from "../controller/compraController.js"

const router = express.Router();

router.route("/")
    .get(compraController.get)
    .post(compraController.postCompra)


router.route("/:id")
    .put(compraController.putCompra)
    .delete(compraController.delete)
    
export default router;
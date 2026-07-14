import mongoose, {Schema, model} from "mongoose";

const compraSchema = new Schema({
    customerId:{type:String},
    quantity:{type:String},
    purcahseDate:{type:Date},
    total:{type:String},
    paymentStatus:{type:Boolean},
    transaccionId:{type:String}
})

export default model("compra", compraSchema)
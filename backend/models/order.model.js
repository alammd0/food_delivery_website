import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },

    restaurant : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Restaurant"
    },

    food : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Food"
    },

    price : {
        type : Number,
        required : true
    },

    quantity : {
        type : Number,
        required : true
    },

    totalPrice : {
        type : Number,
        required : true
        // default : 0
    },    
    
    created : {
        type : Date,
        default : Date.now
    }
});

export default mongoose.model("Order", orderSchema);
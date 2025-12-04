import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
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
    },

    created : {
        type : Date,
        default : Date.now
    }
});

export default mongoose.model("Cart", cartSchema);
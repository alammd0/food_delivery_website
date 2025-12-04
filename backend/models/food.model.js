
import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },

    description : {
        type : String,
        required : true
    },

    prices : {
        type : Number,
        required : true
    },

    imageUrl : {
        type : String,
        required : true
    },

    restaurant : {
        type: mongoose.Schema.Types.ObjectId,
        ref : "Restaurant"
    },

    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },

    order : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Order"
    },

    cart : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Cart"
    },

    ratingandReview : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "FoodRatingAndReview"
    },

    created : {
        type : Date,
        default : Date.now
    }
})

export default mongoose.model("Food", foodSchema);
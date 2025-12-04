import mongoose from "mongoose";

const foodRatingSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },

    food : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Food"
    },

    rating : {
        type : Number,
        required : true
    },

    review : {
        type : String,
        required : true
    },

    created : {
        type : Date,
        default : Date.now
    }
});

export default mongoose.model("FoodRating", foodRatingSchema);
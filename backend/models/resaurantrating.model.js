import mongoose from "mongoose";

const restaurantRatingSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },

    restaurant : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Restaurant"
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

export default mongoose.model("RestaurantRating", restaurantRatingSchema);
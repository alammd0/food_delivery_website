import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
    restaurantName : {
        type : String,
        required : true
    },

    about : {
        type : String,
        required : true
    },

    phone : {
        type : Number,
        required : true
    },

    address : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "restaurantAddress"
    },

    imageUrl : {
        type: String,
        required : true
    },

    ratingandReview : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "restaurantRatingAndReview"
    },

    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },

    food : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Food"
    },

    order : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Order"
    },

    cart : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Cart"
    },

    created : {
        type : Date,
        default : Date.now
    }
});

export default mongoose.model("Restaurant", restaurantSchema);
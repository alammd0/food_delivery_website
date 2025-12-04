import mongoose from "mongoose";

const restaurantAddressSchema = new mongoose.Schema({
    address : {
        type : String,
        required : true
    },

    landmark : {
        type : String,
        required : true
    },

    zipCode : {
        type : Number,
        required : true
    },

    city : {
        type : String,
        required : true
    },

    state : {
        type : String,
        required : true
    },

    country : {
        type : String,
        required : true
    }
});

export default mongoose.model("RestaurantAddress", restaurantAddressSchema);
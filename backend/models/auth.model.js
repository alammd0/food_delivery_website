import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
    fullName : {
        type : String,
        required : true
    },

    email : {
        type : String,
        unique : true,
        required : true
    },

    phone : {
        type : Number,
        required : true
    },

    restaurant : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Restaurant"
    },

    // food: {
    //     type : mongoose.Schema.Types.ObjectId,
    //     ref : "Food"
    // },

    cart : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Cart"
    },

    order : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Order"
    },

    address : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Address"
    },

    password : {
        type : String,
        required : true
    },

    role : {
        type : String,
        required : true,
        default : "User",
        enum : ["User", "Admin"]
    },

    created : {
        type : Date,
        default : Date.now
    }
})

// const Auth = mongoose.model("Auth", authSchema);
// export default Auth;

const Auth = mongoose.model("Auth", authSchema);
export default Auth;
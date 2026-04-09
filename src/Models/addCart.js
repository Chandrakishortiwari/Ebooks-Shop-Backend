import mongoose from "mongoose";

const  cartSchema = new mongoose.Schema({
    userid:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Users"
    },
    item:[{
        bookid:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"AllBooksList"
        },
        quantity:{
            type:Number,
            default:1
        }

    }]
})

const AllCartItem = mongoose.model("AllCartItem", cartSchema);

export default AllCartItem;
import mongoose from "mongoose";

const BookList = new mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    author:{
        type:String,
        require:true
    },
    category:{
        type:String,
        require:true
    },
    price:{
         type:Number,
         require:true
    }, 
    stock:{
         type:Number,
         require:true
    },
    image:{
     type:String,
     require:false
    },
    description:{
     type:String,
     require:false
    }
});

 const AllBooksList = mongoose.model("AllBooksList", BookList);
 export default AllBooksList;
import  mongoose from 'mongoose';

const UsersSchema = new mongoose.Schema({
   name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
         required:true,
    },
    number:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        required:true,
        default: "user"
    },
    password: {
    type:String,
    required:true,
  }
});

const Users = mongoose.model('Users', UsersSchema);

export default Users;
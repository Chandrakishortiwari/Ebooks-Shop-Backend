import  mongoose from 'mongoose';

const SaveOtp = new mongoose.Schema({
 email:{
        type:String,
         required:true,
    },
    otp: {
    type:String,
    required:true,
  }
});

const Storeotp = mongoose.model('Storeotp', SaveOtp);

export default Storeotp;
import mongoose, { Schema }  from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
const userSchema =mongoose.Schema({
    username: {
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        index:true
    },
    email: {
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
    },
    fullname: {
        type:String,
        required:true,
        trim:true,
        index:true
    },
    avatar: {
        type:String, //cloudinary url
    },
    coverImage: {
        type:String,
    },
    watchHistory:[
        {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Video"
        }
    ],
    password:
    {
        type:String,
        required:[true,'Password is reuired'],
    },

    refreshtoken:{
        type:String,
    }

        
},{
    timestamps:true,
})
export const User= mongoose.model('User',userSchema);
import mongoose from "mongoose";
import { GenderEnum, ProviderEnum } from "../../common/enums/index.js";

const userSchema = new mongoose.Schema({

    firstName:{
        type: String,
        required: true,
        minLenght: [2, `firstName cannot be less than 2 char but you have enterd a {VALUE}`],
        maxLenght: 25,
        trim: true
    },
    lastName:{
        type: String,
        required: true,
        minLenght: 2,
        maxLenght: 25,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    phone: String,

    gender:{ type:Number, enum: Object.values(GenderEnum) , defult: GenderEnum.Male },
    provider:{ type:Number, enum: Object.values(ProviderEnum) , defult: ProviderEnum.System},
    profilePicture:String,
    coverprofilePicture:[String],

    confirmEmail: Date,
    changeCredentialsTime: Date, 
},
    {
    
    collection: "Route_Users",
    timestemps: true,
    strict: true,
    strictQuery: true,
    optimisticConcurency: true,
    autoIndex: true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true},


})

userSchema.virtual("username").set(function(value){
    const  [firstName , lastName] = value.split(' ')  || []
    this.set({firstName , lastName})
}).get(function(){
    return this.firstName + " " + this.lastName;
})


export const UserModel = mongoose.models.User || mongoose.model("User" , userSchema);
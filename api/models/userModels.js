import mongoose from "mongoose";
import validator from 'validator'


const userSchema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    email: {type: String, required: true, unique: true, validate:{
        validator: validator.isEmail
    }},
    password: {type: String, required: true}
})

export default mongoose.model('User', userSchema)
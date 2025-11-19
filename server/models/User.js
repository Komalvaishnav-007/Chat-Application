import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true, 
    },   
    fullName: {   
        type: String,   
        required: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6, // Ensuring password is at least 6 characters long
    },
    profilePicture: {
        type: String,
        default: "",
    },
    bio: {
        type: String,  
    }
}, { timestamps: true }); 

// Exporting the User model
const User = mongoose.model("User", userSchema);
export default User;

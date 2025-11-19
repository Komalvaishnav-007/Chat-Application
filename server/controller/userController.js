 // sign up a user
 import cloudinary from "../lib/cloudinary";
import { generateToken } from "../lib/utils";
import User from "../models/User";
 import bcrypt from "../lib/db";


  export const signup = async (req, res) => {
    const { email, name, password, profilePicture, bio } = req.body;

    try {
       if (!email || !name || !password || !profilePicture || !bio) {
           return res.json({ succes : false , message: "All fields are required" });
       }
       const user = await User.findOne({email}); 
         if (user) {
              return res.json({ succes : false , message: "User already exists" });
         }
         const salt = await bcrypt.genSalt(10);
         const hashedPassword = await bcrypt.hash(password, salt);

         const newUser = await User.create({ 
                email,
                name,
                password: hashedPassword,
                profilePicture,
                bio
            });
            const token = generateToken(newUser._id); 
            res.json({ succes: true, userData: newUser , token, message: "User created successfully" });
     
    } catch (error) {
        console.error("Error in signup:", error);
        res.json({ succes: false, message:error.message });
    }}
    // login a user
    export const login = async (req, res) => 
    {
        try {
            const { email, password } = req.body;
            const userData = await User.findOne({ email });

            const isPasswordCorrect = await bcrypt.compare(password, userData.password);

            if(!isPasswordCorrect) {
                return res.json({ succes: false, message: "Invalid credentials" });
            }

            const token = generateToken(userData._id)
            res.json({ succes: true, userData , token, message: "Login Successful" });
        } catch (error) {
            console.log(error.message);
            res.json({ succes: false, message: error.message });
        }
    }

    // Controller to check if user is authenticated

    export const checkAuth = (req, res) => 
    {
        res.json({ succes: true, user: req.user });
    }

// Controller to update user profile

export const updateProfile = async (req, res) => 
{
    try {
        const { profilePic, bio, fullName } = req.body;

        const userId = req.user._id;

        let updatedUser;

        if(!profilePic)
        {
            updatedUser= await User.findByIdAndUpdate(userId, { bio, fullName }, { new: true });
        }
        else{
            const upload = await cloudinary.uploader.upload(profilePic);
            updatedUser = await User.findByIdAndUpdate(userId, {profilePic : upload.secure_url, bio, fullName}, { new: true });
        }
        res.json({ success: true, user: updatedUser });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
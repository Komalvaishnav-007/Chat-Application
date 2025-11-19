import jsonwebtoken from "jsonwebtoken";
// Function to generate a JWT token
export const generateToken = (userId) => {
    const token = jsonwebtoken.sign({userId}, process.env.JWT_SECRET);
    return token;
} 
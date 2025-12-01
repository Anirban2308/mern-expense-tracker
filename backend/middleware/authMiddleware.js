const jwt=require("jsonwebtoken")
const User=require("../models/User")

exports.protect = async (req, res, next) => {
    console.log("---- PROTECT MIDDLEWARE ----");
    console.log("Authorization Header Raw:", req.headers.authorization);

    let token = req.headers.authorization?.split(" ")[1];
    console.log("Extracted Token:", token);

    if (!token) {
        return res.status(401).json({ message: "Not authorized,no token" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Decoded Token:", decoded);

        req.user = await User.findById(decoded.id).select("-password");
        console.log("User from DB:", req.user);

        next();
    } catch (error) {
        console.log("JWT ERROR:", error.message);
        return res.status(401).json({ message: "not authorized,token failed" });
    }
};

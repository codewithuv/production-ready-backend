// import express from "express";
// import  multer from "multer";
// import fs from "fs";
// import {cloudinary} from "../utils/cloudnary.js";  // <-- import your separate config
// import { User } from "../models/user.models.js";

// const router = express.Router();

// // Multer setup (store file temporarily in "uploads")
// const upload = multer({ dest: "public/temp/" });

// // Helper function to upload file to Cloudinary
// const uploadToCloudinary = async (filePath, folder) => {
//   try {
//     const result = await cloudinary.uploader.upload(filePath, { folder });
//     fs.unlinkSync(filePath); // delete local file after upload
//     return result.secure_url;
//   } catch (error) {
//     console.error("Cloudinary upload failed:", error);
//     throw error;
//   }
// };

// // 👌 Test route
// router.get("/test", (req, res) => {
//   res.json({ message: "User route is working!" });
// });

// // 📝 Register route with avatar upload
// router.post("/register", upload.single("avatar"), async (req, res) => {
//   try {
//     const { username, email, fullname, password } = req.body;

//     if (!username || !email || !fullname || !password) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     // Check if user exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists with this email" });
//     }

//     // Upload avatar if provided
//     let avatarUrl = null;
//     if (req.file) {
//       avatarUrl = await uploadToCloudinary(req.file.path, "avatars");
//     }

//     // Create user
//     const user = new User({ username, email, fullname, password, avatar: avatarUrl });
//     await user.save();

//     res.status(201).json({
//       message: "User registered successfully",
//       user: {
//         id: user._id,
//         username: user.username,
//         email: user.email,
//         fullname: user.fullname,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("❌ Error in /register:", error.message);
//     res.status(500).json({ message: "Internal server error", error: error.message });
//   }
// });

// export {router};
import express from "express";
import { registerUser } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer_middlewares.js"; // your multer setup

const router = express.Router();

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "User route is working!" });
});

// Register user route (with avatar + optional cover image uploads)
router.post(
  "/register",
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "coverImage", maxCount: 1 },
  ]),
  registerUser
);

export { router };


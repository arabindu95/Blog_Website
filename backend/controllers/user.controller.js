import bcrypt from "bcryptjs";
import { User } from "./../models/user.model.js";
import jwt from "jsonwebtoken";
import { UploadToCloudinary } from "../utils/uploadToCloudinary.js";

//-----------REGISTER CONTROLLER----------
export const register = async (req, res) => {
  try {
    //all fields cheacking for si gnup
    const { firstName, lastName, email, password } = req.body;
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        errors: " All fields are required",
      });
    }
    // email format cheacking
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        errors: "invalid email",
      });
    }
    //password character length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        errors: " password must be atleast 8 character",
      });
    }

    //hash password
    const hashpassword = await bcrypt.hash(password, 10);

    //email exist
    const existingUserByEmail = await User.findOne({ email: email });
    if (existingUserByEmail) {
      return res.status(400).json({
        success: false,
        errors: "email already exist",
      });
    }
    //user cretaed
    await User.create({ firstName, lastName, email, password: hashpassword });
    return res.status(201).json({
      success: true,
      message: "Account created successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      errors: "failed to register",
    });
  }
};

//----------LOGIN CONTROLLER------------
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    //email & password cheack in frontend
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    //email cheack in DB
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "incorrect email",
      });
    }
    //password cheacking in DB
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({
        success: false,
        message: " incorrect password",
      });
    }
    //token generate
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });
    //cookie option
    const cookieOption = {
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      httpsOnly: true,
      sameSite: "strict",
    };
    //send cookie & json
    return res
      .status(200)
      .cookie("jwtToken", token, cookieOption)
      .json({
        success: true,
        message: `Welcome back ${user.firstName}`,
        user: {
          _id: user._id,
          firstName: user.firstName,
          email: user.email,
          photoUrl: user.photoUrl,
        },
      });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      errors: "failed to register",
    });
  }
};

//-----------LOGOUT CONTROLLER-------------
export const logout = async (_, res) => {
  try {
    res.clearCookie("jwtToken", {
      httpOnly: true,
      sameSite: "strict",
    });
    res.status(200).json({
      success: true,
      message: " you are successfully logged Out",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      errors: "failed to logged Out",
    });
  }
};

//---------------UPLOAD PROFILE IMAGE---------------
export const uploadProfileImage = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: " no file uploaded" });
    }
    //cloudinary upload
    const uploadResult = await UploadToCloudinary(
      req.file.buffer,
      "profile_images",
    );

    const imageURL = uploadResult.secure_url;

    const updateUser = await User.findByIdAndUpdate(
      userId,
      { photoUrl: imageURL },
      { new: true },
    );
    return res.status(200).json({
      success: true,
      message: "uploaded successfully",
      user: updateUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Image upload failed",
    });
  }
};

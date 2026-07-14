import userModel from "../Models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//? Register controller -->
export const register = async (req, res) => {
  const { email, password } = req.body;

  // check if same email exists already ->
  const user = await userModel.findOne({ email });
  if (user) {
    return res.status(400).json({
      success: false,
      message: "User already exists!",
    });
  }

  // hash password and store credentials on DB ->
  const hashPass = await bcrypt.hash(password, 10);

  await userModel.create({
    email: email,
    password: hashPass,
  });

  res
    .status(200)
    .json({ success: true, message: "Cerdentials registered successfully" });
};

//? Login controller -->
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Identify email ->
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 2. verify password ->
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 3. Generate and send JWT-tooken as cookie to client ->
    const token = jwt.sign({ id: user._id }, process.env.secretKey, {
      expiresIn: "1h",
    });
    res.cookie("token", token, {
      httpOnly: true,
      // secure: true, // only https (false in dev)
      sameSite: "strict",
    });

    // 4. send response ->
    res.status(200).json({
      success: true,
      message: "Login successful",
      user: { id: user._id, email: user.email },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error!" });
  }
}

//? Logout controller -->
export const logout = (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ success: true, message: "Logout successful!" });
};

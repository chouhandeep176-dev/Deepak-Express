import userModel from "../Models/user.js";

export const profile = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      profile: {
        userId: userId,
        userEmail: user.email,
      },
    });
  } catch (err) {
    console.log("error : ", err);
    res.status(500).json({ success: false, message: "Server error!" });
  }
};

export const home = (req, res) => {
  res.send("hello world!");
};

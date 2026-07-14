import jwt from "jsonwebtoken";

const verifyJwtToken = async function(req, res, next) {
  try {
    const token = req.cookies.token;

    // check if token is absent -->
    if (!token)
      return res.status(401).json({ success: false, message: "Unauthorized!" });

    const decoded = jwt.verify(token, process.env.secretKey);
    req.userId = decoded.id;
    next();
  } catch (err) {
    console.log(err);

    // check for invalid token -->
    res
      .status(401)
      .json({ success: false, message: "Invalid or expired token!" });
  }
}

export default verifyJwtToken;
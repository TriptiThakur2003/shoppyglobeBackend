import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization; // get auth header

    if (!authHeader || !authHeader.startsWith("JWT "))
      return res.status(401).json({ message: "No token provided" }); // no token

    const token = authHeader.split(" ")[1]; // extract token
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // verify token

    req.user = decoded; // attach user to request
    next(); // continue to next middleware
  } catch (error) {
    res.status(401).json({ message: "Invalid token" }); // token invalid
  }
};

export default auth; // export middleware

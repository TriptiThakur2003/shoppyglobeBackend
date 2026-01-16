import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("JWT "))
      return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

export default auth;

// {
//   "token": ""
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NmE2YmM4ZmY0OGMwZDQ2Y2IzMjcwMiIsImlhdCI6MTc2ODU4MjMyOH0.eiJ4TrDAYLc6ZUptbo8CFMrU0e8tJ645_vXTKJCRoZY
// 696a61438da422e7c9575569
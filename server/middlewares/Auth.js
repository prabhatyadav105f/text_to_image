import jwt from 'jsonwebtoken';

const userAuth = async (req, res, next) => {
  try {
    const token = req.headers.token || req.headers.authorization;

    if (!token) {
      return res.json({ success: false, message: "Not authorized. Login again." });
    }

    const decoded = jwt.verify(token, process.env.jwt_secret);

    if (decoded?.id) {
      req.userId = decoded.id; // ✅ safely attach user ID to request
      next();
    } else {
      return res.json({ success: false, message: "Login again." });
    }

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export default userAuth;

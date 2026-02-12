const authService = require("../services/auth.service");
const jwt = require("jsonwebtoken");
const prisma = require("../config/prisma");

exports.requestOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const result = await authService.requestOtp(email, req.ip);

    res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const result = await authService.verifyOtp(email, otp, req.ip);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: "Refresh token required"
      });
    }

    // Verify signature
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);

    // Check if token exists in DB
    const storedToken = await prisma.refreshToken.findUnique({
      where: { token: refreshToken }
    });

    if (!storedToken) {
      return res.status(403).json({
        success: false,
        message: "Invalid refresh token"
      });
    }

    // Generate new access token
    const newAccessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    return res.status(200).json({
      success: true,
      accessToken: newAccessToken
    });

  } catch (error) {
    return res.status(403).json({
      success: false,
      message: "Invalid or expired refresh token"
    });
  }
};
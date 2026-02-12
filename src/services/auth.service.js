const prisma = require("../config/prisma");
const generateOtp = require("../utils/generateOtp");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.requestOtp = async (email, ip) => {
  if (!email) throw new Error("Email is required");

  let user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    user = await prisma.user.create({
      data: { email }
    });
  }

  const otp = generateOtp();
  const hashedOtp = await bcrypt.hash(otp, 10);

  await prisma.oTP.create({
    data: {
      otpHash: hashedOtp,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
      userId: user.id
    }
  });

  await prisma.activityLog.create({
    data: {
      action: "OTP Requested",
      userId: user.id,
      ip
    }
  });

  console.log("Generated OTP:", otp); // For testing

  return { email };
};

exports.verifyOtp = async (email, otp, ip) => {
  if (!email || !otp) throw new Error("Email and OTP required");

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) throw new Error("User not found");

  const otpRecord = await prisma.oTP.findFirst({
    where: {
      userId: user.id,
      isUsed: false
    },
    orderBy: { id: "desc" }
  });

  if (!otpRecord) throw new Error("No OTP found");

  if (otpRecord.expiresAt < new Date())
    throw new Error("OTP expired");

  const isValid = await bcrypt.compare(otp, otpRecord.otpHash);

  if (!isValid) throw new Error("Invalid OTP");

  await prisma.oTP.update({
    where: { id: otpRecord.id },
    data: { isUsed: true }
  });

  const accessToken = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "15m" }
);

const refreshToken = jwt.sign(
  { userId: user.id },
  process.env.REFRESH_SECRET,
  { expiresIn: "7d" }
);

// Store refresh token in DB
await prisma.refreshToken.create({
  data: {
    token: refreshToken,
    userId: user.id,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  }
});

  await prisma.activityLog.create({
    data: {
      action: "User Logged In",
      userId: user.id,
      ip
    }
  });

  return { accessToken, refreshToken };
};
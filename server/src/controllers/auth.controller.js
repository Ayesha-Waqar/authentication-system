const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const transporter = require("../services/nodemailer");

// ================= REGISTER =================
async function registerUser(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "Enter all Details to register",
    });
  }

  try {
    const isUserExists = await userModel.findOne({ email });

    if (isUserExists) {
      return res.status(409).json({
        message: "User Already Exists",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hash,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV == "production",
      sameSite: process.env.NODE_ENV == "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    try {
      await transporter.sendMail({
        from: process.env.SENDER_MAIL,
        to: email,
        subject: "Account Created",
        text: ` Welcome ! your account is being registered with this email ${email}`,
      });
    } catch (err) {
      console.log("Error sending email:", err);
    }

    return res.status(201).json({
      message: "User Registered Sucessfully",
      username,
      email,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "cant register user",
    });
  }
}

// ================= LOGIN =================
async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: " Enter Complete details",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const verify = await bcrypt.compare(password, user.password);

    if (!verify) {
      return res.status(401).json({
        message: "Details entered are not correct",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV == "production",
      sameSite: process.env.NODE_ENV == "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "user loggedIn sucessfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "cant login user",
    });
  }
}

// ================= LOGOUT =================
async function logoutUser(req, res) {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV == "production",
      sameSite: process.env.NODE_ENV == "production" ? "none" : "strict",
    });

    return res.status(200).json({
      message: "User logged out successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "could not logout user",
    });
  }
}

// ================= SEND VERIFY OTP =================
async function sendVerifyOtp(req, res) {
  const userId = req.user; // SAME as your logic

  const user = await userModel.findById(userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.isAccountVerified) {
    return res.status(409).json({
      message: "Account already verified",
    });
  }

  const otp = String(Math.floor(100000 + Math.random() * 900000));

  user.verifyOtp = otp;
  user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;

  await user.save();

  await transporter.sendMail({
    from: process.env.SENDER_MAIL,
    to: user.email,
    subject: "Verification OTP",
    text: `Your OTP is ${otp}`,
  });

  return res.status(200).json({
    message: "OTP sent",
  });
}

// ================= VERIFY EMAIL =================
async function verifyEmail(req, res) {
  const userID = req.user;
  const { otp } = req.body;

  if (!userID || !otp) {
    return res.status(400).json({
      message: "invalid credentials",
    });
  }

  try {
    const user = await userModel.findById(userID);

    if (!user) {
      return res.status(404).json({
        message: " User not found",
      });
    }

    if (!user.verifyOtp || String(user.verifyOtp).trim() !== String(otp).trim()
    ) {
      return res.status(401).json({ message: "invalid otp" });
    }

    if (user.verifyOtpExpireAt < Date.now()) {
      return res.status(410).json({
        message: "Otp expired",
      });
    }

    user.isAccountVerified = true;
    user.verifyOtp = "";
    user.verifyOtpExpireAt = 0;

    await user.save();

    return res.status(200).json({
      message: "Account verified",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "cant verify otp",
    });
  }
}

// ================= AUTH CHECK =================
async function isAuthorized(req, res) {
  try {
    return res.status(200).json({
      message: "user authorized",
    });
  } catch (err) {
    console.log(err);
    return res.status(403).json({
      message: "can not authorize user",
    });
  }
}

// ================= RESET OTP =================
async function resetOtp(req, res) {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      message: "invalid credentials",
    });
  }

  try {
    const user = await userModel.findOne({ email }); // (syntax fix only)

    if (!user) {
      return res.status(404).json({
        message: "unauthorized user",
      });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));

    user.resetOtp = otp;
    user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;

    await user.save();

    await transporter.sendMail({
      from: process.env.SENDER_MAIL,
      to: user.email,
      subject: "RESET OTP",
      text: `Your OTP is ${otp}`,
    });

    return res.status(200).json({
      message: "OTP sent",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Can't reset Otp",
    });
  }
}

// ================= RESET PASSWORD =================
async function resetPass(req, res) {
  const { email, otp, newPass } = req.body;

  if (!email || !otp || !newPass) {
    return res.status(400).json({
      message: "Enter complete Details",
    });
  }

  try {
    const user = await userModel.findOne({ email }); // (syntax fix only)

    if (!user) {
      return res.status(404).json({
        message: "User is unauthorized",
      });
    }

    if (user.resetOtp == "" || user.resetOtp != otp) {
      return res.status(401).json({
        message: "Invalid otp",
      });
    }

    if (user.resetOtpExpireAt < Date.now()) {
      return res.status(410).json({
        message: "Otp Expired",
      });
    }

    const hashedNewPass = await bcrypt.hash(newPass, 10);

    user.password = hashedNewPass;
    user.resetOtp = "";
    user.resetOtpExpireAt = 0;

    await user.save();

    return res.status(200).json({
      message: "Password Reset",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      mesage: "Cant reset Pass",
    });
  }
}
//2 : 16
module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  sendVerifyOtp,
  verifyEmail,
  isAuthorized,
  resetOtp,
  resetPass,
};

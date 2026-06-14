const crypto = require('crypto');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const generateEmailToken = require('../utils/generateEmailToken');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../services/emailService');
const { successResponse, errorResponse } = require('../utils/apiResponse');

// @desc Register user
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return errorResponse(res, 400, 'Name, email and password are required');
    }
    if (password.length < 6) {
      return errorResponse(res, 400, 'Password must be at least 6 characters');
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return errorResponse(res, 400, 'Email already registered');
    }

    const { token, hashedToken, expiry } = generateEmailToken();

    const user = await User.create({
      name,
      email,
      password,
      verificationToken: hashedToken,
      verificationTokenExpiry: expiry,
    });

    // Send verification email — non-blocking so SMTP issues don't break registration
    sendVerificationEmail(email, name, token).catch((emailErr) =>
      console.error('Verification email failed (non-fatal):', emailErr.message)
    );

    return successResponse(res, 201, 'Registration successful. Please check your email to verify your account.', {
      userId: user._id,
      // In dev mode without SMTP, return the raw token so it can be used directly
      ...(process.env.NODE_ENV !== 'production' ? { devVerifyToken: token } : {}),
    });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// @desc Verify email
const verifyEmail = async (req, res) => {
  try {
    const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
    const user = await User.findOne({
      verificationToken: hashedToken,
      verificationTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return errorResponse(res, 400, 'Invalid or expired verification link');
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiry = undefined;
    await user.save();

    return successResponse(res, 200, 'Email verified successfully. You can now login.');
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// @desc Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 400, 'Email and password are required');
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return errorResponse(res, 401, 'Invalid email or password');
    }

    if (!user.isVerified) {
      return errorResponse(res, 401, 'Please verify your email before logging in');
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return errorResponse(res, 401, 'Invalid email or password');
    }

    const token = generateToken(user._id, user.role);

    return successResponse(res, 200, 'Login successful', {
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        phone: user.phone,
      },
    });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// @desc Forgot password
const forgotPassword = async (req, res) => {
  try {
    if (!req.body.email) {
      return errorResponse(res, 400, 'Email is required');
    }
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return errorResponse(res, 404, 'No account found with this email');
    }

    const { token, hashedToken } = generateEmailToken();
    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();

    // Non-blocking email — SMTP issues should not break the API
    sendPasswordResetEmail(user.email, user.name, token).catch((emailErr) =>
      console.error('Reset email failed (non-fatal):', emailErr.message)
    );

    return successResponse(res, 200, 'Password reset link sent to your email');
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// @desc Reset password
const resetPassword = async (req, res) => {
  try {
    const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return errorResponse(res, 400, 'Invalid or expired reset link');
    }

    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiry = undefined;
    await user.save();

    return successResponse(res, 200, 'Password reset successful. You can now login.');
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// @desc Get current user profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    return successResponse(res, 200, 'Profile fetched', user);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// @desc Update user profile
const updateProfile = async (req, res) => {
  try {
    const { name, phone, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, avatar },
      { new: true, runValidators: true }
    );
    return successResponse(res, 200, 'Profile updated', user);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// @desc Add address
const addAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (req.body.isDefault) {
      user.addresses.forEach((addr) => (addr.isDefault = false));
    }
    user.addresses.push(req.body);
    await user.save();
    return successResponse(res, 200, 'Address added', user.addresses);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

module.exports = {
  register,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
  addAddress,
};

import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { successResponse, errorResponse } from '../utils/response.js';

// Generate JWT Token
const generateToken = (userId, email) => {
  const jwtSecret = process.env.JWT_SECRET || 'fallback_secret';
  return jwt.sign({ userId, email }, jwtSecret, {
    expiresIn: '7d',
  });
};

export const register = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return errorResponse(res, 'All fields are required', 400);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return errorResponse(res, 'User already exists', 409);
    }

    const user = await User.create({
      email,
      password,
      name,
    });

    const token = generateToken(user._id.toString(), user.email);

    return successResponse(
      res,
      {
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
        },
        token,
      },
      'User registered successfully',
      201
    );
  } catch (error) {
    console.error('Register error:', error);
    return errorResponse(res, error.message || 'Registration failed', 500, error);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 'Email and password are required', 400);
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    const token = generateToken(user._id.toString(), user.email);

    return successResponse(res, {
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
      token,
    }, 'Login successful');
  } catch (error) {
    console.error('Login error:', error);
    return errorResponse(res, error.message || 'Login failed', 500, error);
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    if (!req.user) {
      return errorResponse(res, 'User not authenticated', 401);
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    return successResponse(res, {
      id: user._id,
      email: user.email,
      name: user.name,
    }, 'User fetched successfully');
  } catch (error) {
    console.error('Get current user error:', error);
    return errorResponse(res, error.message || 'Failed to fetch user', 500, error);
  }
};
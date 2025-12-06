const accountRepository = require('../repositories/accountRepository');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const account = await accountRepository.getByEmail(email);

    if (!account) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const isPasswordValid = await bcrypt.compare(password, account.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    if (account.role !== 1) {
      return res.status(403).json({
        success: false,
        message: 'Admin access only'
      });
    }

    const token = jwt.sign(
      { id: account.id, email: account.email, role: account.role },
      process.env.JWT_SECRET || 'your_secret_key',
      { expiresIn: '24h' }
    );

    res.status(200).json({
      success: true,
      token: token,
      message: 'Login successful'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const register = async (req, res) => {
  try {
    const { email, password, national_id } = req.body;

    if (!email || !password || !national_id) {
      return res.status(400).json({
        success: false,
        message: 'Email, password, and national_id are required'
      });
    }

    const existingAccount = await accountRepository.getByEmail(email);

    if (existingAccount) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAccount = await accountRepository.create({
      email,
      password: hashedPassword,
      national_id,
      role: 4
    });

    const token = jwt.sign(
      { id: newAccount.id, email: newAccount.email, role: newAccount.role },
      process.env.JWT_SECRET || 'your_secret_key',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      success: true,
      token: token,
      user_id: newAccount.id,
      message: 'Registration successful'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  login,
  register
};

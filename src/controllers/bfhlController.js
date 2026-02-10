const { fibonacci, isPrime, gcd, lcm } = require('../utils/math');
const { askAI } = require('../services/aiService');

const sendSuccess = (res, data) => {
  res.status(200).json({
    is_success: true,
    official_email: process.env.OFFICIAL_EMAIL,
    data
  });
};

exports.handleBFHL = async (req, res, next) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: 'Invalid request structure'
      });
    }

    const key = keys[0];
    const value = body[key];

    switch (key) {
      case 'fibonacci':
        if (!Number.isInteger(value) || value < 0) throw new Error('Invalid fibonacci input');
        return sendSuccess(res, fibonacci(value));

      case 'prime':
        if (!Array.isArray(value)) throw new Error('Invalid prime input');
        return sendSuccess(res, value.filter(isPrime));

      case 'lcm':
        if (!Array.isArray(value) || value.length === 0) throw new Error('Invalid lcm input');
        return sendSuccess(res, value.reduce((a, b) => lcm(a, b)));

      case 'hcf':
        if (!Array.isArray(value) || value.length === 0) throw new Error('Invalid hcf input');
        return sendSuccess(res, value.reduce((a, b) => gcd(a, b)));

      case 'AI':
        if (typeof value !== 'string') throw new Error('Invalid AI input');
        const aiAnswer = await askAI(value);
        return sendSuccess(res, aiAnswer);

      default:
        return res.status(400).json({
          is_success: false,
          message: 'Unsupported key'
        });
    }
  } catch (err) {
    next(err);
  }
};

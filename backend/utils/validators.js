const { body, validationResult } = require('express-validator');

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
}

const registerRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const orderRules = [
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('customer.email').isEmail().withMessage('Valid customer email is required'),
  body('total').isFloat({ gt: 0 }).withMessage('Total must be greater than 0'),
];

const paymentRules = [
  body('orderId').notEmpty().withMessage('orderId is required'),
  body('amount').isFloat({ gt: 0 }).withMessage('amount must be greater than 0'),
];

module.exports = { validate, registerRules, orderRules, paymentRules };

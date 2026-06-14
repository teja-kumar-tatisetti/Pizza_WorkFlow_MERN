const transporter = require('../config/nodemailer');

const sendVerificationEmail = async (email, name, token) => {
  const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${token}`;
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: '🍕 Verify Your PizzaHub Account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #121212; color: #fff; padding: 40px; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #FF6B00; font-size: 32px; margin: 0;">🍕 PizzaHub</h1>
          <p style="color: #999; margin-top: 5px;">Smart Pizza Delivery</p>
        </div>
        <h2 style="color: #fff;">Welcome, ${name}! 👋</h2>
        <p style="color: #ccc; line-height: 1.6;">Thanks for signing up! Please verify your email address to get started.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${verifyUrl}" style="background: #FF6B00; color: #fff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px;">Verify Email</a>
        </div>
        <p style="color: #666; font-size: 12px;">This link expires in 24 hours. If you didn't create an account, ignore this email.</p>
      </div>
    `,
  };
  await transporter.sendMail(mailOptions);
};

const sendPasswordResetEmail = async (email, name, token) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${token}`;
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: '🔐 Reset Your PizzaHub Password',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #121212; color: #fff; padding: 40px; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #FF6B00; font-size: 32px; margin: 0;">🍕 PizzaHub</h1>
        </div>
        <h2 style="color: #fff;">Password Reset Request</h2>
        <p style="color: #ccc;">Hi ${name}, click below to reset your password. This link expires in 1 hour.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" style="background: #FF6B00; color: #fff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px;">Reset Password</a>
        </div>
        <p style="color: #666; font-size: 12px;">If you didn't request this, please ignore this email.</p>
      </div>
    `,
  };
  await transporter.sendMail(mailOptions);
};

const sendOrderConfirmationEmail = async (email, name, order) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: `✅ Order Confirmed - #${order.orderNumber}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #121212; color: #fff; padding: 40px; border-radius: 12px;">
        <h1 style="color: #FF6B00;">🍕 PizzaHub</h1>
        <h2 style="color: #4CAF50;">Order Confirmed! 🎉</h2>
        <p style="color: #ccc;">Hi ${name}, your order <strong>#${order.orderNumber}</strong> has been received!</p>
        <div style="background: #1E1E1E; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="color: #FFC857; font-size: 18px; margin: 0;">Total: ₹${order.totalAmount}</p>
          <p style="color: #999; margin: 5px 0 0;">Estimated Delivery: 45 minutes</p>
        </div>
        <p style="color: #ccc;">Track your order on the PizzaHub app.</p>
      </div>
    `,
  };
  await transporter.sendMail(mailOptions);
};

const sendLowStockAlert = async (items) => {
  const itemList = items
    .map(
      (item) =>
        `<li style="color: #FF6B00;">${item.itemName} - ${item.quantity} ${item.unit} remaining</li>`
    )
    .join('');
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: process.env.ADMIN_EMAIL,
    subject: '⚠️ PizzaHub - Low Stock Alert',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #121212; color: #fff; padding: 40px; border-radius: 12px;">
        <h1 style="color: #FF6B00;">🍕 PizzaHub - Stock Alert</h1>
        <h2 style="color: #FF4444;">⚠️ Low Stock Items</h2>
        <p style="color: #ccc;">The following items are running low:</p>
        <ul style="color: #ccc;">${itemList}</ul>
        <p style="color: #999; font-size: 12px;">Please restock immediately to avoid order disruptions.</p>
      </div>
    `,
  };
  await transporter.sendMail(mailOptions);
};

module.exports = {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
  sendLowStockAlert,
};

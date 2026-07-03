const crypto = require("crypto");
const Razorpay = require("razorpay");
const Order = require("../models/Order");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Creates a Razorpay order for the given amount and links it to our own
// Order document so we can verify payment against it later.
async function createRazorpayOrder(req, res) {
  try {
    const { amount, orderId } = req.body; // amount in rupees

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(amount * 100), // Razorpay expects paise
      currency: "INR",
      receipt: orderId,
    });

    await Order.findByIdAndUpdate(orderId, { razorpayOrderId: razorpayOrder.id });

    res.json({
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Recomputes the HMAC signature ourselves and compares it to the one
// Razorpay sent back. This is the step that actually proves the payment
// is genuine — never trust a "success" message from the frontend alone.
async function verifyPayment(req, res) {
  try {
    const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      await Order.findByIdAndUpdate(orderId, { paymentStatus: "failed" });
      return res.status(400).json({ message: "Payment verification failed" });
    }

    const order = await Order.findByIdAndUpdate(
      orderId,
      { paymentStatus: "paid", razorpayPaymentId: razorpay_payment_id },
      { new: true }
    );

    res.json({ message: "Payment verified", order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { createRazorpayOrder, verifyPayment };

import * as paymentService from "../services/payment.service.js";

export async function initiateMpesa(req, res, next) {
  try {
    const { bookingId, phone } = req.body;
    if (!bookingId || !phone) {
      return res.status(400).json({ error: "bookingId and phone are required" });
    }

    const payment = await paymentService.initiateStkPush({
      userId: req.user.id,
      bookingId,
      phone: phone.trim(),
    });
    return res.status(202).json({ payment });
  } catch (err) {
    return next(err);
  }
}

export async function mpesaCallback(req, res, next) {
  try {
    await paymentService.handleDarajaCallback(req.body);
    // Safaricom expects a 200 acknowledgement even on failed/cancelled payments
    return res.status(200).json({ ResultCode: 0, ResultDesc: "Accepted" });
  } catch (err) {
    return next(err);
  }
}
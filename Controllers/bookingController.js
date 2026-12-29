import * as bookingService from "../services/booking.service.js";

export async function createBooking(req, res, next) {
  try {
    const { eventId, ticketTypeId, quantity, phone } = req.body;
    if (!eventId || !quantity || Number(quantity) <= 0) {
      return res.status(400).json({ error: "eventId and positive quantity are required" });
    }

    const booking = await bookingService.createBooking({
      userId: req.user.id,
      eventId,
      ticketTypeId: ticketTypeId || null,
      quantity: Number(quantity),
      phone: phone?.trim(),
    });
    return res.status(201).json({ booking });
  } catch (err) {
    return next(err);
  }
}

export async function listMyBookings(req, res, next) {
  try {
    const bookings = await bookingService.listByUser(req.user.id);
    return res.status(200).json({ bookings });
  } catch (err) {
    return next(err);
  }
}

export async function getBooking(req, res, next) {
  try {
    const booking = await bookingService.getBookingForUser({
      bookingId: req.params.id,
      userId: req.user.id,
    });
    return res.status(200).json({ booking });
  } catch (err) {
    return next(err);
  }
}
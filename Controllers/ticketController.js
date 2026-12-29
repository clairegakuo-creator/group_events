import * as ticketService from "../services/ticket.service.js";

export async function listMyTickets(req, res, next) {
  try {
    const tickets = await ticketService.listByAttendee(req.user.id);
    return res.status(200).json({ tickets });
  } catch (err) {
    return next(err);
  }
}

export async function getTicket(req, res, next) {
  try {
    const ticket = await ticketService.getTicketForAttendee({
      ticketId: req.params.id,
      userId: req.user.id,
    });
    return res.status(200).json({ ticket });
  } catch (err) {
    return next(err);
  }
}

export async function checkInTicket(req, res, next) {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ error: "Ticket code is required" });
    }

    const result = await ticketService.verifyAndCheckIn({
      code: String(code).trim(),
      organiserId: req.user.id,
    });
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}
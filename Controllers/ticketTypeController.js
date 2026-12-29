import * as ticketTypeService from "../services/ticketType.service.js";

export async function listTicketTypes(req, res, next) {
  try {
    const items = await ticketTypeService.listByEvent(req.params.eventId);
    return res.status(200).json({ ticketTypes: items });
  } catch (err) {
    return next(err);
  }
}

export async function createTicketType(req, res, next) {
  try {
    const { name, price, capacity } = req.body;
    if (!name || price == null || Number(price) < 0 || Number(capacity) <= 0) {
      return res.status(400).json({ error: "name, non-negative price, and positive capacity are required" });
    }

    const ticketType = await ticketTypeService.create({
      eventId: req.params.eventId,
      organiserId: req.user.id,
      name: name.trim(),
      price: Number(price),
      capacity: Number(capacity),
    });
    return res.status(201).json({ ticketType });
  } catch (err) {
    return next(err);
  }
}

export async function updateTicketType(req, res, next) {
  try {
    const ticketType = await ticketTypeService.update({
      ticketTypeId: req.params.id,
      organiserId: req.user.id,
      updates: req.body,
    });
    return res.status(200).json({ ticketType });
  } catch (err) {
    return next(err);
  }
}
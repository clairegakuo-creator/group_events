import * as eventService from "../services/event.service.js";

export async function listEvents(req, res, next) {
  try {
    const { search, category, dateFrom, dateTo, page = "1", limit = "10" } = req.query;
    const data = await eventService.listEvents({
      search,
      category,
      dateFrom,
      dateTo,
      page: Number(page) || 1,
      limit: Math.min(Number(limit) || 10, 50),
    });
    return res.status(200).json(data);
  } catch (err) {
    return next(err);
  }
}

export async function getEvent(req, res, next) {
  try {
    const event = await eventService.getEventById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
    return res.status(200).json({ event });
  } catch (err) {
    return next(err);
  }
}

export async function createEvent(req, res, next) {
  try {
    const { title, description, date, venue, capacity, ticketTypes } = req.body;
    if (!title || !date || !venue || Number(capacity) <= 0) {
      return res.status(400).json({ error: "title, date, venue, and positive capacity are required" });
    }

    const event = await eventService.createEvent({
      organiserId: req.user.id,
      title: title.trim(),
      description: description?.trim() || "",
      date,
      venue: venue.trim(),
      capacity: Number(capacity),
      ticketTypes,
    });
    return res.status(201).json({ event });
  } catch (err) {
    return next(err);
  }
}

export async function updateEvent(req, res, next) {
  try {
    const event = await eventService.updateEvent({
      eventId: req.params.id,
      organiserId: req.user.id,
      updates: req.body,
    });
    return res.status(200).json({ event });
  } catch (err) {
    return next(err);
  }
}

export async function deleteEvent(req, res, next) {
  try {
    await eventService.deleteEvent({
      eventId: req.params.id,
      organiserId: req.user.id,
    });
    return res.status(200).json({ message: "Event deleted" });
  } catch (err) {
    return next(err);
  }
}
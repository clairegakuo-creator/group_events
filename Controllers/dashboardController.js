import * as dashboardService from "../services/dashboard.service.js";

export async function getEventDashboard(req, res, next) {
  try {
    const stats = await dashboardService.getEventStats({
      eventId: req.params.eventId,
      organiserId: req.user.id,
    });
    return res.status(200).json({ dashboard: stats });
  } catch (err) {
    return next(err);
  }
}
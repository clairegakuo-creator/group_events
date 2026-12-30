import * as authService from "../Services/auth.service.js";

const ALLOWED_ROLES = new Set(["organiser", "attendee"]);

export async function register(req, res, next) {
  try {
    const { name, email, password, role = "attendee" } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "name, email, and password are required" });
    }
    if (!ALLOWED_ROLES.has(role)) {
      return res.status(400).json({ error: "role must be organiser or attendee" });
    }

    const result = await authService.register({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
    });
    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "email and password are required" });
    }

    const result = await authService.login({
      email: email.trim().toLowerCase(),
      password,
    });
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}

export async function logout(req, res, next) {
  try {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    await authService.logout({ userId: req.user?.id, token });
    return res.status(200).json({ message: "Logged out" });
  } catch (err) {
    return next(err);
  }
}
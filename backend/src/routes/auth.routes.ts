import { Router } from "express";
import * as auth from "../controllers/auth.controller";
import {
  authenticate,
  adminOnly,
  teacherUp,
  studentUp,
} from "../middlewares/auth.middleware";

const router = Router();

// Public
router.post("/register", auth.register);
router.post("/login", auth.login);
router.post("/refresh", auth.refresh);

// Authenticated
router.post("/logout", authenticate, auth.logout);
router.get("/me", authenticate, auth.getMe);

// Role-based
router.get("/admin-only", authenticate, adminOnly, (_, res) =>
  res.json({ message: "Admin area" }),
);
router.get("/teacher-up", authenticate, teacherUp, (_, res) =>
  res.json({ message: "Teacher & Admin area" }),
);
router.get("/student-up", authenticate, studentUp, (_, res) =>
  res.json({ message: "All roles area" }),
);

export default router;

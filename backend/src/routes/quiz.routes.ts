import { Router } from "express";
import * as quizController from "../controllers/quiz.controller";
import {
  authenticate,
  studentUp,
  teacherUp,
} from "../middlewares/auth.middleware";
import {
  getPublicQuizById,
  getPublicQuizzes,
} from "../controllers/public.quiz.controller";

const router = Router();
// Public routes cho student — phải đứng TRƯỚC /:id
router.get("/public", authenticate, studentUp, getPublicQuizzes);
router.get("/public/:id", authenticate, studentUp, getPublicQuizById);
router.use(authenticate, teacherUp);

router.get("/", quizController.getQuizzes);
router.get("/:id", quizController.getQuizById);
router.post("/", quizController.createQuiz);
router.put("/:id", quizController.updateQuiz);
router.delete("/:id", quizController.deleteQuiz);
router.patch("/:id/publish", quizController.togglePublish);

export default router;

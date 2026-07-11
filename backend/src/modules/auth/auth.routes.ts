import { Router } from "express";

import { AuthController } from "./auth.controller";
import { authenticate } from "../../middlewares/auth.middleware";
import { me } from "./me.controller";
import { authorize } from "../../middlewares/role.middleware";
import { adminDashboard } from "./admin.controller";
const router = Router();

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.get("/me", authenticate, me);
router.get(
  "/admin",
  authenticate,
  authorize("ADMIN"),
  adminDashboard
);
export default router;
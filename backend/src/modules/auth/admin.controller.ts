import { Response } from "express";
import { AuthRequest } from "../../middlewares/auth.middleware";

export const adminDashboard = (
  req: AuthRequest,
  res: Response
) => {

  return res.json({
    success: true,
    message: "Welcome Admin 🚀",
    user: req.user,
  });

};
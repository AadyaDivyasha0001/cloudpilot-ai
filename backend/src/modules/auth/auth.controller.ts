import { Request, Response } from "express";

import { registerSchema } from "./auth.schema";
import { AuthService } from "./auth.service";

import { asyncHandler } from "../../utils/asyncHandler";
import { loginSchema } from "./auth.schema";
export class AuthController {
   static login = asyncHandler(async (req, res) => {

  const body = loginSchema.parse(req.body);

  const result = await AuthService.login(body);

  return res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });

});
  static register = asyncHandler(async (req: Request, res: Response) => {

    const body = registerSchema.parse(req.body);

    const result = await AuthService.register(body);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });

  });

}
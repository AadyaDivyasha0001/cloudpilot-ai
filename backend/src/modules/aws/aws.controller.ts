import { Request, Response } from "express";

import { AwsService } from "./aws.service";
import { connectAwsSchema } from "./aws.schema";

export class AwsController {

  // Connect AWS Account
 static async addAccount(
    req: Request,
    res: Response
) {

    try {

        const body = connectAwsSchema.parse(req.body);

        const account = await AwsService.connectAws(
            req.user!.userId,
            body
        );

        return res.status(201).json({
            success: true,
            message: "AWS Account Connected Successfully",
            data: account,
        });

    } catch (error: any) {

        return res.status(400).json({
            success: false,
            message: error.message,
        });

    }

}
  // Get Connected AWS Accounts
  static async getAccounts(req: Request, res: Response) {
    return res.status(200).json({
      success: true,
      message: "Get Accounts API",
    });
  }

  // Delete AWS Account
  static async deleteAccount(req: Request, res: Response) {
    return res.status(200).json({
      success: true,
      message: "Delete Account API",
    });
  }

  // Sync AWS Resources
  static async syncResources(req: Request, res: Response) {
    return res.status(200).json({
      success: true,
      message: "Sync Resources API",
    });
  }

  // Get AWS Resources
  static async getResources(req: Request, res: Response) {
    return res.status(200).json({
      success: true,
      message: "Get Resources API",
    });
  }
}
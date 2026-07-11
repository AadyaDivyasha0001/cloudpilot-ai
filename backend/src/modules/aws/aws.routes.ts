import { Router } from "express";

import { AwsController } from "./aws.controller";
import { authenticate } from "../../middlewares/authenticate";
import { authorize } from "../../middlewares/authorize";

const router = Router();

/*
|--------------------------------------------------------------------------
| Cloud Accounts
|--------------------------------------------------------------------------
*/

// Add AWS Account
router.post(
  "/accounts",
  authenticate,
  authorize("USER", "ADMIN"),
  AwsController.addAccount
);

// Get all AWS Accounts of logged-in user
router.get(
  "/accounts",
  authenticate,
  authorize("USER", "ADMIN"),
  AwsController.getAccounts
);

// Delete AWS Account
router.delete(
  "/accounts/:id",
  authenticate,
  authorize("USER", "ADMIN"),
  AwsController.deleteAccount
);

/*
|--------------------------------------------------------------------------
| Cloud Resources
|--------------------------------------------------------------------------
*/

// Sync AWS Resources
router.post(
  "/resources/sync",
  authenticate,
  authorize("USER", "ADMIN"),
  AwsController.syncResources
);

// Get Resources
router.get(
  "/resources",
  authenticate,
  authorize("USER", "ADMIN"),
  AwsController.getResources
);

export default router;
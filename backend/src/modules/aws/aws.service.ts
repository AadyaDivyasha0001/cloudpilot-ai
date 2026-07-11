import {
  STSClient,
  GetCallerIdentityCommand,
} from "@aws-sdk/client-sts";

import { prisma } from "../../lib/prisma";
import { encrypt } from "../../security/encryption";
import { ConnectAwsInput } from "./aws.schema";

export class AwsService {
  static async connectAws(
    userId: string,
    data: ConnectAwsInput
  ) {
    // Create AWS STS Client
    const client = new STSClient({
      region: data.region,
      credentials: {
        accessKeyId: data.accessKeyId,
        secretAccessKey: data.secretAccessKey,
      },
    });

    // Verify credentials
    const identity = await client.send(
      new GetCallerIdentityCommand({})
    );

    // Encrypt Secret Key
    const encrypted = encrypt(data.secretAccessKey);

    // Save in Database
    const account = await prisma.cloudAccount.create({
      data: {
        provider: "AWS",

        accountId: identity.Account!,

        accountName: identity.Arn!,

        region: data.region,

        accessKeyId: data.accessKeyId,

        encryptedSecretKey: encrypted.encrypted,

        iv: encrypted.iv,

        authTag: encrypted.authTag,

        userId: userId,
      },
    });

    return account;
  }
}
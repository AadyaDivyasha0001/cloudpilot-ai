import dotenv from "dotenv";

dotenv.config();
import { encrypt, decrypt } from "./security/encryption";

const secret = "MY_SECRET_ACCESS_KEY";

const encrypted = encrypt(secret);

console.log(encrypted);

const decrypted = decrypt(
  encrypted.encrypted,
  encrypted.iv,
  encrypted.authTag
);

console.log(decrypted);
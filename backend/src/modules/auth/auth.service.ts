import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { prisma } from "../../lib/prisma";
import { RegisterInput } from "./auth.schema";
import { jwtConfig } from "../../config/jwt";
import { LoginInput } from "./auth.schema";
export class AuthService {

    static async login(data: LoginInput) {

  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordCorrect = await bcrypt.compare(
    data.password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new Error("Invalid email or password");
  }

  const accessToken = jwt.sign(
    {
      userId: user.id,
      role: user.role,
    },
    jwtConfig.accessSecret,
    {
      expiresIn: jwtConfig.accessExpiresIn,
    }
  );

  const refreshToken = jwt.sign(
    {
      userId: user.id,
    },
    jwtConfig.refreshSecret,
    {
      expiresIn: jwtConfig.refreshExpiresIn,
    }
  );

  const { password, ...safeUser } = user;

  return {
    user: safeUser,
    accessToken,
    refreshToken,
  };
}

  static async register(data: RegisterInput) {

    const existingUser = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser) {
      throw new Error("Email already exists.");
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      },
    });

    const accessToken = jwt.sign(
      {
        userId: user.id,
        role: user.role,
      },
      jwtConfig.accessSecret,
      {
        expiresIn: jwtConfig.accessExpiresIn,
      }
    );

   const { password, ...safeUser } = user;

return {
  user: safeUser,
  accessToken,
};
  }
}
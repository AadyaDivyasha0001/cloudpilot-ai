export const jwtConfig = {
  accessSecret: process.env.JWT_SECRET ?? "cloudpilot_access_secret",
  accessExpiresIn: "15m" as const,

  refreshSecret:
    process.env.JWT_REFRESH_SECRET ?? "cloudpilot_refresh_secret",
  refreshExpiresIn: "7d" as const,
};
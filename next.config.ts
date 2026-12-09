import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

// Every env file must define these. A key missing from .env.staging would silently
// fall back to its .env.production value.
const ENV_FILES = [".env.development", ".env.staging", ".env.production"];
const REQUIRED_ENV = ["NEXT_PUBLIC_ENV_MODE", "NEXT_PUBLIC_API_BASE_URL"];

function assertEnvFiles() {
  const missing = ENV_FILES.flatMap((file) => {
    const env = parseEnv(readFileSync(file, "utf8"));
    return REQUIRED_ENV.filter((key) => !env[key]).map((key) => `${file}: ${key}`);
  });
  if (missing.length) {
    throw new Error(`Missing env vars: ${missing.join(", ")}`);
  }
}

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Phones on the local network open the dev server by its LAN address. Next blocks the dev
  // scripts for any origin not listed here, so the page never hydrates and no button works.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  // Dev logs would print Server Action arguments, including passwords and addresses.
  logging: { serverFunctions: false },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(phase: string) {
  if (phase === PHASE_PRODUCTION_BUILD) assertEnvFiles();
  return nextConfig;
}

import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// `next dev` only trusts localhost. Also trust this machine's own addresses, so the
// "Network" URL works (e.g. from a phone). Has no effect on production builds.
const ownAddresses = Object.values(networkInterfaces()).flatMap((list) =>
  (list ?? []).filter(({ family }) => family === "IPv4").map(({ address }) => address),
);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ownAddresses,
  // Pin the root: a stray lockfile in a parent folder would otherwise be picked up.
  turbopack: { root: __dirname },
};

export default nextConfig;

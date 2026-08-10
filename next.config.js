/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

// If deploying to https://<user>.github.io/<repo>/, set NEXT_PUBLIC_BASE_PATH="/<repo>"
// (also set as a build-time env var). If deploying to a root <user>.github.io repo,
// leave it unset.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  basePath: basePath,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

module.exports = nextConfig;

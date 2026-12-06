import withPWA from 'next-pwa';

/** @type {import("next").NextConfig} */
const config = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'cdn1.iconfinder.com',
      },
    ],
  },
};

const withNextPWA = withPWA({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
});

// @ts-expect-error error
export default withNextPWA(config);

/** @type {import('next').NextConfig} */

import config from "./config.js";

const nextConfig = {
  /* config options here */

  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },

  images: {
    domains: ["upload.wikimedia.org"],

    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },

      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },

      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },

      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },

  env: {
    DB_URI: config.DB_URI,
    API: config.API,
    CLIENT_URL: config.CLIENT_URL,

    CLOUDINARY_CLOUD_NAME: config.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: config.CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET: config.CLOUDINARY_API_SECRET,
    GOOGLE_API_KEY: config.GOOGLE_API_KEY,
    GOOGLE_CLIENT_SECRET: config.GOOGLE_CLIENT_SECRET,

    NEXTAUTH_SECRET: config.NEXTAUTH_SECRET,
    RAZORPAY_KEY_ID: config.RAZORPAY_KEY_ID,
    RAZORPAY_KEY_SECRET: config.RAZORPAY_KEY_SECRET,
    PAYPAL_CLIENT_ID: config.PAYPAL_CLIENT_ID,

    PAYPAL_CLIENT_SECRET: config.PAYPAL_CLIENT_SECRET,
    GAMIL_USER: config.GAMIL_USER,
    GMAIL_APP_PASS: config.GMAIL_APP_PASS,
  },

  reactCompiler: true,
};

export default nextConfig;

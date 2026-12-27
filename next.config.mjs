import { z } from 'zod';
const isStatic = process.env.PORTFOLIO_STATIC === '1';
/** @type {import('next').NextConfig} */
const config = {
  ...(isStatic ? { output: 'export', trailingSlash: true } : {}),
  poweredByHeader: false,
  devIndicators: false,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Only this boolean is inlined into the site, never provider credentials.
  env: {
    NEXT_PUBLIC_MAIL_ENABLED: String(
      !isStatic &&
        Boolean(
          process.env.RESEND_API_KEY?.trim() &&
          z.email().safeParse(process.env.CONTACT_FROM?.trim()).success,
        ),
    ),
  },
};
export default config;

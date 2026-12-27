import type { NextApiRequest, NextApiResponse } from 'next';
import { deliver } from '@/lib/delivery';

export const config = { api: { bodyParser: { sizeLimit: '16kb' } } };
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json')
    return res.status(415).end();
  if (
    req.headers['sec-fetch-site'] === 'cross-site' ||
    (process.env.CONTACT_ORIGIN && req.headers.origin !== process.env.CONTACT_ORIGIN)
  )
    return res.status(403).end();
  const status = await deliver(req.body, {
    key: process.env.RESEND_API_KEY,
    from: process.env.CONTACT_FROM,
  });
  return res.status(status).json({ accepted: status === 200 });
}

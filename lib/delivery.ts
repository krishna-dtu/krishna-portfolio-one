import { z } from 'zod';
import { profile } from '@/data/profile';
import { messageSchema } from './contact';

type Config = { key?: string; from?: string };
export async function deliver(input: unknown, config: Config, request: typeof fetch = fetch) {
  const result = messageSchema.safeParse(input);
  if (!result.success) return 400;
  const from = config.from?.trim(),
    key = config.key?.trim();
  if (!from || !key || !z.email().safeParse(from).success) return 503;
  const { name, email, message } = result.data;
  try {
    const response = await request('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(9000),
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: email,
        subject: 'Portfolio enquiry from ' + name,
        text: message + '\n\n' + name + ' <' + email + '>',
      }),
    });
    if (!response.ok) return 502;
    const body: unknown = await response.json();
    return z.object({ id: z.string().trim().min(1), error: z.never().optional() }).safeParse(body)
      .success
      ? 200
      : 502;
  } catch {
    return 502;
  }
}

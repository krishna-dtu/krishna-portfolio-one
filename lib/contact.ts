import { z } from 'zod';
import { profile } from '@/data/profile';

const singleLine = z
  .string()
  .trim()
  .min(1)
  .max(90)
  .regex(/^[^\r\n]+$/);
export const messageSchema = z
  .object({
    name: singleLine,
    email: z.string().trim().max(254).pipe(z.email()),
    message: z.string().trim().min(5).max(2000),
    website: z.literal('').optional(),
  })
  .strict();
export type Message = z.infer<typeof messageSchema>;
export function draft(data: Message) {
  return (
    'mailto:' +
    profile.email +
    '?subject=' +
    encodeURIComponent('Portfolio enquiry from ' + data.name) +
    '&body=' +
    encodeURIComponent(data.message + '\n\n' + data.name + '\n' + data.email)
  );
}

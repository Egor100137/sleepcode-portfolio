import crypto from 'crypto';
import { cookies } from 'next/headers';

const secret = () => process.env.ADMIN_SECRET || 'sleepcode-secret-2026';
export function makeToken() {
  return crypto.createHmac('sha256', secret()).update('admin').digest('hex');
}
export async function isAdmin() {
  const c = await cookies();
  return c.get('admin_token')?.value === makeToken();
}

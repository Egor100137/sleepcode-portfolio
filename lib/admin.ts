import crypto from 'crypto';
import { cookies } from 'next/headers';

const secret = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || 'dev-secret';
export function makeToken() {
  return crypto.createHmac('sha256', secret()).update('admin').digest('hex');
}
export async function isAdmin() {
  const c = await cookies();
  return c.get('admin_token')?.value === makeToken();
}
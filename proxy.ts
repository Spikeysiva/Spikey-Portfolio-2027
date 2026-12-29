import { next } from '@vercel/functions/middleware';
import { handleAccess, noStore } from './server/access.mjs';

export default async function proxy(request: Request) {
  const response = await handleAccess(request);
  if (response) return response;
  return process.env.PORTFOLIO_PIN ? next({ headers: noStore }) : next();
}

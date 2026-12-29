import { next } from '@vercel/functions/middleware';
import { handleAccess, noStore } from './server/access.mjs';

// Vercel's built-in TypeScript build does not install Node's type definitions.
declare const process: { env: Record<string, string | undefined> };

export default async function proxy(request: Request) {
  const response = await handleAccess(request);
  if (response) return response;
  return process.env.PORTFOLIO_PIN ? next({ headers: noStore }) : next();
}

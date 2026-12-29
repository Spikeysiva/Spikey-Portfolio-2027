import { next } from '@vercel/functions';
import { handleAccess, noStore } from './server/access.mjs';

export default async function middleware(request) {
  const response = await handleAccess(request);
  if (response) return response;
  return process.env.PORTFOLIO_PIN ? next({headers:noStore}) : next();
}

import { verifySignature } from '../services/auth.ts';
import { UnauthorizedError } from '../utils/errors';
import { Context, Next } from 'hono';

export const auth = async (c: Context, next: Next) => {
  const signature = c.req.header('X-Signature');
  const address = c.req.header('X-Wallet-Address'); // Updated to match README example (X-Wallet-Address vs X-Address)
  const timestamp = c.req.header('X-Timestamp');

  if (!signature || !address || !timestamp) {
    throw new UnauthorizedError();
  }

  // Prevent replay attacks (5 minute window)
  const now = Date.now();
  const reqTime = parseInt(timestamp);
  if (isNaN(reqTime) || Math.abs(now - reqTime) > 5 * 60 * 1000) {
    throw new UnauthorizedError();
  }

  const message = `Sign to verify: ${timestamp}`;
  const isValid = await verifySignature(message, signature, address);

  if (!isValid) {
    throw new UnauthorizedError();
  }

  c.set('address', address);
  await next();
};

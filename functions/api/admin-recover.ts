import type { PagesContext } from '../_lib/cf';
import { hashPassword, json, timingSafeEqual } from '../_lib/util';

/**
 * One-time owner password recovery.
 * Requires a high-entropy ADMIN_RECOVERY_TOKEN Pages secret and consumes it
 * permanently in D1 after the first successful recovery. Never deletes site data.
 */
export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
  if (!env.DB) return json({ error: 'Database binding is missing.' }, 503);
  const configuredToken = env.ADMIN_RECOVERY_TOKEN || '';
  if (configuredToken.length < 32) {
    return json({ error: 'Recovery is not enabled. Add a temporary ADMIN_RECOVERY_TOKEN secret in Cloudflare Pages settings.' }, 503);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json() as Record<string, unknown>;
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const token = String(body.token || '');
  const newPassword = String(body.newPassword || '');
  if (!timingSafeEqual(token, configuredToken)) return json({ error: 'Invalid recovery token.' }, 401);
  if (newPassword.length < 12 || newPassword.length > 128) {
    return json({ error: 'New password must be 12 to 128 characters long.' }, 400);
  }

  const email = (env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (!email) return json({ error: 'Admin email is not configured.' }, 503);

  // Claim the one-time recovery slot before changing the password. A failed
  // or repeated request cannot reset the account again using the same token.
  const claim = await env.DB.prepare(
    "INSERT OR IGNORE INTO rate_limits (bucket, count, reset_at) VALUES ('admin-password-recovery-used', 1, 2147483647)"
  ).run();
  if (!claim.meta?.changes) return json({ error: 'This recovery token has already been used.' }, 410);

  const user = await env.DB.prepare('SELECT id FROM users WHERE email = ?')
    .bind(email).first<{ id: string }>();
  if (!user) {
    await env.DB.prepare("DELETE FROM rate_limits WHERE bucket = 'admin-password-recovery-used'").run();
    return json({ error: 'No existing admin account was found. Your designs have not been changed.' }, 404);
  }

  const fresh = await hashPassword(newPassword);
  await env.DB.prepare('UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?')
    .bind(fresh.hash, fresh.salt, user.id).run();

  return json({ success: true, message: 'Password reset successfully. Remove ADMIN_RECOVERY_TOKEN from Cloudflare Pages secrets now.' });
};

export const onRequestGet = async (): Promise<Response> =>
  json({ error: 'Use POST to perform owner password recovery.' }, 405);

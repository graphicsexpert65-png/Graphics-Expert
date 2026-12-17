import type { PagesContext } from '../_lib/cf';
import { hashPassword, json } from '../_lib/util';

/**
 * One-time password reset using the private ADMIN_PASSWORD Pages secret.
 * The secret must be changed by the owner to the desired new password first.
 * The D1 one-time claim prevents this endpoint from resetting the account again.
 * Existing user, designs, categories, and files are never deleted.
 */
export const onRequestPost = async ({ env }: PagesContext): Promise<Response> => {
  if (!env.DB) return json({ error: 'Database binding is missing.' }, 503);

  const newPassword = env.ADMIN_PASSWORD || '';
  const email = (env.ADMIN_EMAIL || '').trim().toLowerCase();

  if (newPassword.length < 12 || newPassword.length > 128) {
    return json({ error: 'Set ADMIN_PASSWORD in Cloudflare Pages as your new password (12–128 characters), then retry.' }, 503);
  }
  if (!email) return json({ error: 'ADMIN_EMAIL is not configured.' }, 503);

  const user = await env.DB.prepare('SELECT id FROM users WHERE email = ?')
    .bind(email).first<{ id: string }>();
  if (!user) return json({ error: 'Existing admin account was not found. No site data was changed.' }, 404);

  const claim = await env.DB.prepare(
    "INSERT OR IGNORE INTO rate_limits (bucket, count, reset_at) VALUES ('admin-password-secret-reset-used', 1, 2147483647)"
  ).run();
  if (!claim.meta?.changes) {
    return json({ error: 'This one-time reset has already been used. Contact the site owner to re-enable recovery.' }, 410);
  }

  const fresh = await hashPassword(newPassword);
  await env.DB.prepare('UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?')
    .bind(fresh.hash, fresh.salt, user.id).run();

  return json({ success: true, message: 'Admin password reset successfully. Sign in using the new ADMIN_PASSWORD.' });
};

export const onRequestGet = async (): Promise<Response> =>
  json({ error: 'Use POST to reset the owner password.' }, 405);

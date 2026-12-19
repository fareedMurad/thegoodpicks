/**
 * Email utility — stub implementation.
 *
 * Email sending is not configured yet. All functions safely no-op.
 * When you are ready to add email, plug in a provider here
 * (e.g. Resend, SendGrid, Brevo) without changing any other file.
 *
 * Every call site already handles a false/null return gracefully.
 */

export interface SendEmailParams {
  to: { email: string; name?: string };
  subject: string;
  htmlContent: string;
  textContent?: string;
}

/**
 * Send a transactional email.
 * Currently a no-op — returns false until a provider is configured.
 */
export async function sendTransactionalEmail(_params: SendEmailParams): Promise<boolean> {
  // No email provider configured — silently skip.
  return false;
}

/**
 * Build an email verification HTML body.
 * Ready to use once a provider is wired in.
 */
export function buildVerificationEmail(firstName: string, verificationUrl: string): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thegoodpicks.com";
  return `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="color:#16a34a;">Verify your email — TheGoodPicks</h2>
      <p>Hi ${firstName || "there"},</p>
      <p>Please verify your email address by clicking the button below:</p>
      <a href="${verificationUrl}" style="background:#16a34a;color:#fff;padding:12px 24px;text-decoration:none;border-radius:6px;display:inline-block;margin:16px 0;">Verify Email</a>
      <p style="font-size:12px;color:#666;">If you did not create a TheGoodPicks account, please ignore this email. This link expires in 24 hours.</p>
      <hr/>
      <p style="font-size:11px;color:#999;">TheGoodPicks · <a href="${siteUrl}/unsubscribe">Unsubscribe</a></p>
    </div>
  `;
}

/**
 * Build a password reset HTML body.
 * Ready to use once a provider is wired in.
 */
export function buildPasswordResetEmail(firstName: string, resetUrl: string): string {
  return `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="color:#16a34a;">Reset your password — TheGoodPicks</h2>
      <p>Hi ${firstName || "there"},</p>
      <p>Click the button below to reset your password. This link expires in 1 hour.</p>
      <a href="${resetUrl}" style="background:#16a34a;color:#fff;padding:12px 24px;text-decoration:none;border-radius:6px;display:inline-block;margin:16px 0;">Reset Password</a>
      <p style="font-size:12px;color:#666;">If you did not request a password reset, please ignore this email and your password will remain unchanged.</p>
    </div>
  `;
}

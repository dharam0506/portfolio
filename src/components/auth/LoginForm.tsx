interface LoginFormProps {
  nextPath: string;
  errorCode?: string;
}

const ERROR_MESSAGES: Record<string, string> = {
  not_configured:
    "Google OAuth environment variables are not configured on the server yet.",
  google_denied: "Google sign-in was cancelled or denied.",
  invalid_state:
    "Security check failed (expired or invalid OAuth state). Please try again.",
  invalid_callback: "Incomplete response from Google. Please try again.",
  token_exchange_failed: "Unable to complete Google token exchange.",
  userinfo_failed: "Unable to verify Google account profile.",
  owner_only:
    "You are signed in as a visitor. Only the portfolio owner can access /dashboard — you can view the full resume at /resume.",
  oauth_error: "Unexpected error during Google sign-in. Please try again.",
};

export function LoginForm({ nextPath, errorCode }: LoginFormProps) {
  const errorMessage = errorCode
    ? ERROR_MESSAGES[errorCode] ?? "Sign-in failed. Please try again."
    : null;

  const googleHref = `/api/auth/google?next=${encodeURIComponent(nextPath)}`;

  return (
    <div className="space-y-4">
      {errorMessage ? (
        <p
          role="alert"
          className="rounded border border-[var(--status-error)]/40 bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--status-error)]"
        >
          {errorMessage}
        </p>
      ) : null}

      <a
        href={googleHref}
        className="flex w-full items-center justify-center gap-2.5 rounded bg-[var(--ink-primary)] px-4 py-2.5 text-sm font-medium text-[var(--ink-on-accent)] transition-opacity hover:opacity-90"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current"
        >
          <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
        </svg>
        Continue with Google
      </a>

      <p className="font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
        Sign in with any verified Google account to view the full print-ready
        resume. Owner dashboard access remains restricted to{" "}
        <code>Dharam Patel</code>.
      </p>
    </div>
  );
}

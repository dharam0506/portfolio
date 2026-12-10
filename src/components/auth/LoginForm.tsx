"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import {
  getFirebaseClientAuth,
  getGoogleAuthProvider,
  isFirebaseClientConfigured,
} from "@/lib/firebase/client";
import { SignOutButton } from "./SignOutButton";

interface LoginFormProps {
  nextPath: string;
  errorCode?: string;
}

const ERROR_MESSAGES: Record<string, string> = {
  not_configured:
    "Firebase Authentication environment variables are not configured yet.",
  google_denied: "Google sign-in was cancelled or denied.",
  owner_only:
    "You are not the owner. You cannot log in to the owner dashboard.",
};

export function LoginForm({ nextPath, errorCode }: LoginFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [clientError, setClientError] = useState<string | null>(
    errorCode ? ERROR_MESSAGES[errorCode] ?? "Sign-in failed. Please try again." : null
  );

  async function handleGoogleSignIn() {
    setClientError(null);

    if (!isFirebaseClientConfigured()) {
      setClientError(ERROR_MESSAGES.not_configured!);
      return;
    }

    setLoading(true);
    try {
      const auth = getFirebaseClientAuth();
      const provider = getGoogleAuthProvider();
      const credential = await signInWithPopup(auth, provider);
      const idToken = await credential.user.getIdToken();

      const res = await fetch("/api/auth/firebase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken, next: nextPath }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        redirectTo?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        if (res.status === 403) {
          await auth.signOut().catch(() => undefined);
        }
        setClientError(data.error ?? "Unable to verify Firebase session.");
        return;
      }

      router.push(data.redirectTo ?? "/resume");
      router.refresh();
    } catch (err) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code)
          : "";
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        setClientError("Google sign-in popup was closed.");
      } else {
        setClientError("Google sign-in failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      {clientError ? (
        <div className="space-y-2.5">
          <p
            role="alert"
            className="rounded border border-[var(--status-error)]/40 bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--status-error)]"
          >
            {clientError}
          </p>
          {errorCode === "owner_only" ? (
            <SignOutButton
              redirectTo="/login"
              label="Sign out & switch account"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-recessed)] disabled:opacity-50"
            />
          ) : null}
        </div>
      ) : null}

      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="flex w-full items-center justify-center gap-2.5 rounded bg-[var(--ink-primary)] px-4 py-2.5 text-sm font-medium text-[var(--ink-on-accent)] transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current"
        >
          <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
        </svg>
        {loading ? "Signing in..." : "Continue with Google"}
      </button>

      <p className="font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
        Powered by Firebase Authentication. Any verified Google account can
        view the full print-ready resume; owner dashboard access remains
        restricted to <code>Dharam Patel</code>.
      </p>
    </div>
  );
}

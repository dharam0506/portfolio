"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { signOut } from "firebase/auth";
import {
  getFirebaseClientAuth,
  isFirebaseClientConfigured,
} from "@/lib/firebase/client";

interface SignOutButtonProps {
  redirectTo?: string;
  label?: string;
  className?: string;
  onSignedOut?: () => void;
}

export function SignOutButton({
  redirectTo = "/",
  label = "Sign Out",
  className,
  onSignedOut,
}: SignOutButtonProps) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      if (isFirebaseClientConfigured()) {
        await signOut(getFirebaseClientAuth()).catch(() => undefined);
      }
      await fetch("/api/auth/logout", { method: "POST" });
      onSignedOut?.();
      router.push(redirectTo);
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={signingOut}
      className={
        className ??
        "inline-flex items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-recessed)] disabled:opacity-50 print:hidden"
      }
    >
      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
      {signingOut ? "Signing out..." : label}
    </button>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { SessionStatusResponse } from "@/lib/auth/types";
import { SignOutButton } from "./SignOutButton";

export function AuthHeaderActions() {
  const [session, setSession] = useState<SessionStatusResponse | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/session", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<SessionStatusResponse>) : null))
      .then((data) => {
        if (active && data) {
          setSession(data);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  if (!session?.authenticated) {
    return (
      <Link
        href="/login"
        className="rounded bg-[var(--ink-primary)] px-3 py-1.5 font-mono text-xs text-[var(--ink-on-accent)] transition-opacity hover:opacity-90"
      >
        Login
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {session.role === "owner" ? (
        <Link
          href="/dashboard"
          className="rounded bg-[var(--ink-primary)] px-3 py-1.5 font-mono text-xs text-[var(--ink-on-accent)] transition-opacity hover:opacity-90"
        >
          Dashboard
        </Link>
      ) : null}
      <SignOutButton
        redirectTo="/"
        onSignedOut={() => setSession({ authenticated: false })}
      />
    </div>
  );
}

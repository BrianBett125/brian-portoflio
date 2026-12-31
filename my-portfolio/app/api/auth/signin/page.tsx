"use client";

import Link from "next/link";
import { getProviders, signIn } from "next-auth/react";
import type { ClientSafeProvider } from "next-auth/react";
import { useEffect, useState } from "react";

export default function SignIn() {
  const [providers, setProviders] = useState<Record<
    string,
    ClientSafeProvider
  > | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getProviders()
      .then((resolved) => {
        if (!active) return;
        setProviders(resolved ?? {});
      })
      .catch(() => {
        if (!active) return;
        setLoadFailed(true);
        setProviders({});
      });
    return () => {
      active = false;
    };
  }, []);

  const providerList = providers ? Object.values(providers) : [];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-4 py-12 text-center">
      <h1 className="text-3xl font-bold">Sign In</h1>
      {providers === null ? (
        <p className="text-foreground-secondary" role="status">Loading providers...</p>
      ) : providerList.length > 0 ? (
        providerList.map((provider) => (
          <div key={provider.id}>
            <button
              className="ui-button ui-button-primary min-h-11"
              onClick={() => signIn(provider.id)}
            >
              Sign in with {provider.name}
            </button>
          </div>
        ))
      ) : (
        <div className="max-w-md space-y-4" role="status">
          <p className="text-foreground-secondary">
            {loadFailed
              ? "Unable to load sign-in providers right now."
              : "No sign-in providers are currently configured for this environment."}
          </p>
          <Link className="ui-button" href="/">
            Back to portfolio
          </Link>
        </div>
      )}
    </div>
  );
}

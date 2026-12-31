"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-col items-start justify-center px-4 py-16"><h1 className="text-4xl font-black text-foreground">This page could not load.</h1><button type="button" onClick={reset} className="ui-button ui-button-primary mt-6">Try again</button></section>;
}

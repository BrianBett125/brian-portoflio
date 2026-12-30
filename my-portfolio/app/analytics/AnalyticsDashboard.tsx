"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "./AnalyticsDashboard.module.css";

export default function AnalyticsDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/api/auth/signin");
  }, [status, router]);

  if (status === "loading") return <p className={styles.message}>Loading analytics access…</p>;
  if (!session) return null;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.label}>Private area</p>
        <h1>Analytics dashboard</h1>
        <p>Visit and engagement data will appear here when a verified analytics source is connected.</p>
      </header>
      <section className={styles.empty} aria-labelledby="analytics-empty-title" role="status">
        <h2 id="analytics-empty-title">No analytics data available</h2>
        <p>This dashboard has no connected data source. No sample figures are shown.</p>
      </section>
    </main>
  );
}

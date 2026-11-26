"use client";

import { Coffee, LogIn } from "lucide-react";
import Button from "@/shared/components/Button/Button";
import Field from "@/shared/components/Field/Field";
import { useLogin } from "../../hooks/useLogin";
import styles from "./LoginForm.module.scss";

export default function LoginForm() {
  const { email, setEmail, password, setPassword, error, submitting, submit, configured } =
    useLogin();

  return (
    <div className={styles.screen}>
      <form className={styles.card} onSubmit={submit}>
        <span className={styles.logo}>
          <Coffee aria-hidden="true" />
        </span>
        <h1 className={styles.title}>Free Coffee Counter</h1>
        <p className={styles.subtitle}>Count the cups. Claim the freebies.</p>

        {!configured && (
          <p className={styles.notice}>
            Supabase is not configured yet. Copy <code>.env.example</code> to{" "}
            <code>.env.local</code> and fill in your keys.
          </p>
        )}

        <Field
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Field
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" icon={LogIn} disabled={submitting || !configured}>
          {submitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </div>
  );
}

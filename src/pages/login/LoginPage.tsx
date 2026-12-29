import { useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router";
import { getSafeRedirect, useAuth } from "@/features/auth";
import { getRequestErrorMessage } from "@/shared/api";
import { ROUTES } from "@/shared/config";
import { validateEmail } from "@/shared/lib";
import { Button, TextField } from "@/shared/ui";
import styles from "./LoginPage.module.css";

export function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // All hooks are above this line: an early return must come after them.
  // This is also the only place that redirects after a successful login
  if (user !== null) {
    return (
      <Navigate to={getSafeRedirect(location.state, ROUTES.profile)} replace />
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const validationError = validateEmail(email);
    if (validationError !== null) {
      setError(validationError);
      return; // no request for an obviously invalid email
    }

    setIsSubmitting(true);

    try {
      const isLoggedIn = await login(email);

      if (!isLoggedIn) {
        setError("No account found with this email.");
      }
    } catch (requestError) {
      console.error(requestError);
      setError(
        getRequestErrorMessage(
          requestError,
          "Sign in failed. Please try again.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <h1 className={styles.title}>Sign in</h1>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          error={error}
          onChange={(event) => {
            setEmail(event.target.value);
            setError(null);
          }}
        />

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </Button>

        <p className={styles.hint}>Demo: use anna@example.com</p>
      </form>
    </>
  );
}

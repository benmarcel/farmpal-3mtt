
import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../context/useAuth";
import Alert from "../components/Alert";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

function LoginPage() {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alertInfo, setAlertInfo] = useState(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const redirectRef = useRef(null);

  // Display authentication errors
  useEffect(() => {
    if (error) {
      setAlertInfo({
        message: error.message || "Unable to log in.",
        type: "error",
      });
    }
  }, [error]);

  // Clean up redirect timer
  useEffect(() => {
    return () => clearTimeout(redirectRef.current);
  }, []);

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || isRedirecting) return;

    setAlertInfo(null);

    if (!email.trim() || !password) {
      setAlertInfo({
        message: "Please enter both email and password.",
        type: "error",
      });
      return;
    }

    if (!validateEmail(email.trim())) {
      setAlertInfo({
        message: "Please enter a valid email address.",
        type: "error",
      });
      return;
    }

    try {
      const result = await login({
        email: email.trim(),
        password,
      });

      if (result.success) {
        setAlertInfo({
          message: result.message || "Login successful!",
          type: "success",
        });

        setIsRedirecting(true);
        setPassword("");

        redirectRef.current = setTimeout(() => {
          navigate("/inventory", { replace: true });
        }, 1500);
      } else {
        setAlertInfo({
          message:
            result.message ||
            "Login failed. Please try again.",
          type: "error",
        });
      }
    } catch (err) {
      setAlertInfo({
        message:
          err.message ||
          "Something went wrong. Please try again.",
        type: "error",
      });
    }
  };

  return (
    <AuthLayout
      title="Welcome back!"
      description="Log in to continue to your FarmPal account."
      icon="lock"
    >

      {/* Alert */}
      {alertInfo && (
        <div className="mb-5">
          <Alert
            message={alertInfo.message}
            type={alertInfo.type}
            onClose={() => setAlertInfo(null)}
            autoHideDuration={5000}
          />
        </div>
      )}

      {/* Login Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <AuthInput
          id="email"
          label="Email address"
          icon="mail"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />

        <AuthInput
          id="password"
          label="Password"
          icon="lock"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        <div className="pt-2">

          <AuthButton
            loading={loading || isRedirecting}
            loadingText={
              isRedirecting
                ? "Redirecting..."
                : "Logging in..."
            }
          >
            Log in
          </AuthButton>

        </div>

      </form>

      {/* Signup Link */}
      <p className="text-center text-body-md text-light-on-surface-variant mt-6">

        Don't have an account?{" "}

        <Link
          to="/signup"
          className="font-semibold text-light-primary hover:underline"
        >
          Sign up
        </Link>

      </p>

      {/* Bottom Divider */}
      <div className="border-t border-light-outline-variant mt-8 pt-5">

        <div className="flex items-center justify-center gap-2 text-light-secondary">

          <span className="material-symbols-outlined text-lg">
            eco
          </span>

          <span className="text-body-sm">
            Your smart companion for everyday farming.
          </span>

        </div>

      </div>

    </AuthLayout>
  );
}

export default LoginPage;

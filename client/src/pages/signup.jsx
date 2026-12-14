
import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../context/useAuth";
import Alert from "../components/Alert";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

const initialUserData = {
  name: "",
  email: "",
  password: "",
  address: "",
  phone: "",
};

const Signup = () => {
  const [userData, setUserData] = useState(initialUserData);
  const [alertInfo, setAlertInfo] = useState(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const navigate = useNavigate();
  const { signup, loading, error } = useAuth();

  const redirectRef = useRef(null);

  // Display authentication errors
  useEffect(() => {
    if (error) {
      setAlertInfo({
        message: error.message || "Unable to create account.",
        type: "error",
      });
    }
  }, [error]);

  // Clean up redirect timer
  useEffect(() => {
    return () => clearTimeout(redirectRef.current);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || isRedirecting) return;

    setAlertInfo(null);

    // Validate required fields
    if (
      !userData.name.trim() ||
      !userData.email.trim() ||
      !userData.password.trim() ||
      !userData.address.trim() ||
      !userData.phone.trim()
    ) {
      setAlertInfo({
        message: "Please complete all required fields.",
        type: "error",
      });
      return;
    }

    if (!validateEmail(userData.email.trim())) {
      setAlertInfo({
        message: "Please enter a valid email address.",
        type: "error",
      });
      return;
    }

    const submitData = {
      name: userData.name.trim(),
      email: userData.email.trim(),
      password: userData.password,
      address: userData.address.trim(),
      phone: userData.phone.trim(),
    };

    try {
      const result = await signup(submitData);

      if (result.success) {
        setAlertInfo({
          message:
            result.message ||
            "Account created successfully!",
          type: "success",
        });

        setIsRedirecting(true);
        setUserData({ ...initialUserData });

        redirectRef.current = setTimeout(() => {
          navigate("/inventory", { replace: true });
        }, 1500);
      } else {
        setAlertInfo({
          message:
            result.message ||
            "Signup failed. Please try again.",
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
      title="Create your account"
      description="Get started with smarter farm management."
      icon="person_add"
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

      {/* Signup Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-3"
      >

        {/* Full Name */}
        <AuthInput
          id="name"
          name="name"
          label="Full name"
          icon="person"
          placeholder="Enter your full name"
          value={userData.name}
          onChange={handleChange}
          autoComplete="name"
          required
        />

        {/* Email */}
        <AuthInput
          id="email"
          name="email"
          label="Email address"
          icon="mail"
          type="email"
          placeholder="you@example.com"
          value={userData.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />

        {/* Password */}
        <AuthInput
          id="password"
          name="password"
          label="Password"
          icon="lock"
          type="password"
          placeholder="Create a password"
          value={userData.password}
          onChange={handleChange}
          autoComplete="new-password"
          required
        />

        {/* Phone */}
        <AuthInput
          id="phone"
          name="phone"
          label="Phone number"
          icon="call"
          type="tel"
          placeholder="+234 801 234 5678"
          value={userData.phone}
          onChange={handleChange}
          autoComplete="tel"
          required
        />

        {/* Address */}
        <AuthInput
          id="address"
          name="address"
          label="Farm address"
          icon="location_on"
          placeholder="Farm address, city, state"
          value={userData.address}
          onChange={handleChange}
          autoComplete="street-address"
          required
        />

        {/* Submit */}
        <div className="pt-2">

          <AuthButton
            loading={loading || isRedirecting}
            loadingText={
              isRedirecting
                ? "Redirecting..."
                : "Creating account..."
            }
          >
            Create account
          </AuthButton>

        </div>

      </form>

      {/* Login Link */}
      <p className="text-center text-body-md text-light-on-surface-variant mt-6">

        Already have an account?{" "}

        <Link
          to="/login"
          className="font-semibold text-light-primary hover:underline"
        >
          Log in
        </Link>

      </p>

    </AuthLayout>
  );
};

export default Signup;

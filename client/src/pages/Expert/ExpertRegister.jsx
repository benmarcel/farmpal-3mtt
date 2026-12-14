
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import useFetch from "../../hooks/useFetch";
import Alert from "../../components/Alert";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

const initialExpertData = {
  name: "",
  phone: "",
  password: "",
  expertise: "",
  languages: "",
};

const ExpertRegister = () => {
  const [expertData, setExpertData] = useState(initialExpertData);
  const [alertInfo, setAlertInfo] = useState(null);

  const { request, loading, error } = useFetch();

  // Display API errors
  useEffect(() => {
    if (error) {
      setAlertInfo({
        message: error.message || "Registration failed.",
        type: "error",
      });
    }
  }, [error]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setExpertData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Convert comma-separated values into arrays
  const parseList = (value) => {
    return [
      ...new Set(
        value
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      ),
    ];
  };

  // Register expert
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setAlertInfo(null);

    const { name, phone, password, expertise, languages } =
      expertData;

    // Validate required fields
    if (
      !name.trim() ||
      !phone.trim() ||
      !password.trim() ||
      !expertise.trim() ||
      !languages.trim()
    ) {
      setAlertInfo({
        message: "Please complete all required fields.",
        type: "error",
      });

      return;
    }

    const expertiseList = parseList(expertise);
    const languageList = parseList(languages);

    if (!expertiseList.length || !languageList.length) {
      setAlertInfo({
        message:
          "Please enter at least one area of expertise and one language.",
        type: "error",
      });

      return;
    }

    try {
      const payload = {
        name: name.trim(),
        phone: phone.trim(),
        password,
        expertise: expertiseList,
        languages: languageList,
      };

      const response = await request(
        "/expert/register",
        "POST",
        payload
      );

      setAlertInfo({
        message:
          response.message ||
          "Expert registered successfully!",
        type: "success",
      });

      setExpertData({ ...initialExpertData });

    } catch (err) {
      setAlertInfo({
        message:
          err.response?.data?.message ||
          err.message ||
          "Registration failed. Please try again.",
        type: "error",
      });
    }
  };

  return (
    <AuthLayout
  title="Register as an expert"
  description="Join our network of agricultural professionals."
  icon="school"
  backgroundImage="/images/expert-auth.webp"
  brandHeading="Share your knowledge."
  brandSubheading="Grow better farms."
  brandDescription="Connect with farmers and help them make informed agricultural decisions."
>

      {/* Alert */}
      {alertInfo && (
        <div className="mb-3">
          <Alert
            message={alertInfo.message}
            type={alertInfo.type}
            onClose={() => setAlertInfo(null)}
            autoHideDuration={5000}
          />
        </div>
      )}

      {/* Expert Registration Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-3"
      >

        {/* Full Name */}
        <AuthInput
          id="expert-name"
          name="name"
          label="Full name"
          icon="person"
          type="text"
          placeholder="Enter your full name"
          value={expertData.name}
          onChange={handleChange}
          autoComplete="name"
          required
        />

        {/* WhatsApp Number */}
        <AuthInput
          id="expert-phone"
          name="phone"
          label="WhatsApp number"
          icon="call"
          type="tel"
          placeholder="2348012345678"
          value={expertData.phone}
          onChange={handleChange}
          autoComplete="tel"
          required
        />

        {/* Password */}
        <AuthInput
          id="expert-password"
          name="password"
          label="Password"
          icon="lock"
          type="password"
          placeholder="Create a password"
          value={expertData.password}
          onChange={handleChange}
          autoComplete="new-password"
          required
        />

        {/* Areas of Expertise */}
        <div className="space-y-1">

          <AuthInput
            id="expert-expertise"
            name="expertise"
            label="Areas of expertise"
            icon="agriculture"
            type="text"
            placeholder="e.g. Cassava, Poultry"
            value={expertData.expertise}
            onChange={handleChange}
            aria-describedby="expertise-hint"
            required
          />

          <p
            id="expertise-hint"
            className="text-xs text-light-on-surface-variant"
          >
            Separate multiple entries with commas.
          </p>

        </div>

        {/* Languages Spoken */}
        <div className="space-y-1">

          <AuthInput
            id="expert-languages"
            name="languages"
            label="Languages spoken"
            icon="translate"
            type="text"
            placeholder="e.g. English, Yoruba"
            value={expertData.languages}
            onChange={handleChange}
            aria-describedby="languages-hint"
            required
          />

          <p
            id="languages-hint"
            className="text-xs text-light-on-surface-variant"
          >
            Separate multiple entries with commas.
          </p>

        </div>

        {/* Submit Button */}
        <div className="pt-1">

          <AuthButton
            loading={loading}
            loadingText="Registering..."
          >
            Register as expert
          </AuthButton>

        </div>

      </form>

      {/* Back to Home */}
      <div className="flex justify-center mt-4">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-body-sm text-light-secondary hover:text-light-primary transition-colors"
        >
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-lg"
          >
            arrow_back
          </span>

          Back to home
        </Link>

      </div>

    </AuthLayout>
  );
};

export default ExpertRegister;

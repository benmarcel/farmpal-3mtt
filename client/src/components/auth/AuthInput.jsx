
import { useState } from "react";

const AuthInput = ({
  label,
  icon,
  type = "text",
  id,
  required = false,
  ...props
}) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="space-y-1">

      <label
        htmlFor={id}
        className="block text-label-lg text-light-on-surface"
      >
        {label}

        {required && (
          <span className="text-light-error ml-1">*</span>
        )}
      </label>

      <div className="flex items-center gap-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-3.5 focus-within:border-light-primary focus-within:ring-1 focus-within:ring-light-primary transition-colors">

        {/* Leading Icon */}
        {icon && (
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-light-outline text-xl shrink-0"
          >
            {icon}
          </span>
        )}

        <input
          {...props}
          id={id}
          required={required}
          type={
            isPassword
              ? passwordVisible
                ? "text"
                : "password"
              : type
          }
          className="w-full min-w-0 py-2.5 bg-transparent outline-none border-0 text-body-md text-light-on-surface placeholder:text-light-outline"
        />

        {/* Password Visibility */}
        {isPassword && (
          <button
            type="button"
            onClick={() =>
              setPasswordVisible((previous) => !previous)
            }
            aria-label={
              passwordVisible
                ? "Hide password"
                : "Show password"
            }
            aria-pressed={passwordVisible}
            className="flex items-center justify-center w-8 h-8 rounded-full text-light-outline hover:text-light-primary hover:bg-light-surface-container-low transition-colors shrink-0"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-xl"
            >
              {passwordVisible
                ? "visibility_off"
                : "visibility"}
            </span>
          </button>
        )}

      </div>

    </div>
  );
};

export default AuthInput;

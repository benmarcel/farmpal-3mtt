
const AuthButton = ({
  children,
  loading = false,
  loadingText = "Please wait...",
  disabled = false,
}) => {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className="w-full flex items-center justify-center gap-2 bg-light-primary text-light-on-primary rounded-full px-5 py-3.5 font-label text-label-lg hover:bg-light-primary-container transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
    >

      {loading ? (
        <>
          <span
            aria-hidden="true"
            className="material-symbols-outlined animate-spin text-xl"
          >
            progress_activity
          </span>

          {loadingText}
        </>
      ) : (
        <>
          {children}

          <span
            aria-hidden="true"
            className="material-symbols-outlined text-xl"
          >
            arrow_forward
          </span>
        </>
      )}

    </button>
  );
};

export default AuthButton;

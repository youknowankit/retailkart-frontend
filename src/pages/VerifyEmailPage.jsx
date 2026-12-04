import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { verifyEmail } from "../features/auth/authService";

function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");

  // Prevent duplicate verification requests in React StrictMode.
  const requestStarted = useRef(false);

  useEffect(() => {
    if (requestStarted.current) return;

    requestStarted.current = true;

    const confirmEmail = async () => {
      if (!token) {
        setStatus("error");
        setMessage("Verification token is missing.");
        return;
      }

      try {
        const response = await verifyEmail(token);

        setStatus("success");
        setMessage(
          response.message || "Your email has been verified successfully.",
        );
      } catch (error) {
        setStatus("error");

        const responseData = error.response?.data;

        const validationErrors = responseData?.details
          ?.map((item) => item.message)
          .join(", ");

        setMessage(
          validationErrors ||
            responseData?.message ||
            "Email verification failed. Your link may be invalid or expired.",
        );
      }
    };

    confirmEmail();
  }, [token]);

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-violet-100 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-violet-100 bg-white p-8 text-center shadow-xl shadow-indigo-100/50">
        {status === "loading" && (
          <>
            <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

            <h1 className="text-2xl font-bold text-indigo-700">
              Verifying your email
            </h1>

            <p className="mt-3 text-sm text-slate-500">
              Please wait while we verify your email address.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="mb-5 text-5xl">✓</div>

            <h1 className="text-2xl font-bold text-green-700">
              Email verified!
            </h1>

            <p className="mt-3 text-sm text-slate-600">{message}</p>

            <Link
              to="/login"
              className="mt-7 inline-block rounded-lg bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Continue to Login
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <div className="mb-5 text-5xl">!</div>

            <h1 className="text-2xl font-bold text-red-600">
              Verification failed
            </h1>

            <p className="mt-3 text-sm text-slate-600">{message}</p>

            <Link
              to="/"
              className="mt-7 inline-block rounded-lg bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Return Home
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default VerifyEmailPage;

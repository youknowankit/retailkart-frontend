import { Fragment, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../features/auth/useAuth";
import { updateUserProfile } from "../features/users/userService";
import { changePassword } from "../features/auth/authService";

function AccountPage() {
  const { user, logout, refreshAuth } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Check whether the user has actually changed anything.
  const hasChanges =
    formData.firstName !== user.firstName ||
    formData.lastName !== user.lastName;

  const handleEdit = () => {
    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
    });
    setError("");
    setSuccess("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
    });
    setError("");
    setIsEditing(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPasswordData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    if (passwordData.currentPassword === passwordData.newPassword) {
      setPasswordError("Your new password must be different.");
      return;
    }

    try {
      setIsChangingPassword(true);

      await changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setPasswordSuccess("Password changed successfully. Please log in again.");

      // The backend revokes all sessions, including the current one.
      await logout();
    } catch (error) {
      setPasswordError(
        error.response?.data?.message ||
          "Unable to change your password. Please try again.",
      );
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Prevent submission when nothing has changed.
    if (!hasChanges || isSaving) return;

    setError("");
    setSuccess("");

    try {
      setIsSaving(true);

      await updateUserProfile(formData);
      await refreshAuth();

      setIsEditing(false);
      setSuccess("Your profile has been updated successfully.");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to update your profile. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <section className="min-h-[70vh] bg-slate-50 px-4 py-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Account
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your personal information and account settings.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-[260px_1fr]">
          {/* Profile Sidebar */}
          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                {user.firstName?.charAt(0).toUpperCase()}
                {user.lastName?.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0">
                <h2 className="truncate font-semibold text-slate-900">
                  {user.firstName} {user.lastName}
                </h2>
                <p className="truncate text-xs text-slate-500">{user.email}</p>
              </div>
            </div>

            <div className="my-5 border-t border-slate-100" />

            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Account Status
            </p>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm text-slate-600">Email verification</span>

              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  user.isEmailVerified
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {user.isEmailVerified ? "Verified" : "Pending"}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-slate-600">Account type</span>
              <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold capitalize text-indigo-700">
                {user.role}
              </span>
            </div>
          </aside>

          {/* Account Details */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Personal Information
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {isEditing
                    ? "Update your personal information."
                    : "Your registered account details."}
                </p>
              </div>

              <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0"
                  />
                </svg>
              </div>
            </div>

            {success && (
              <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                {success}
              </p>
            )}

            {error && (
              <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )}

            <form
              onSubmit={handleSubmit}
              onKeyDown={(event) => {
                if (event.key === "Enter" && event.target.tagName === "INPUT") {
                  event.preventDefault();
                }
              }}
            >
              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                <div className="border-b border-slate-100 pb-3">
                  <label
                    htmlFor="firstName"
                    className="text-xs font-medium text-slate-400"
                  >
                    First Name
                  </label>

                  {isEditing ? (
                    <input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      minLength={2}
                      maxLength={50}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {user.firstName}
                    </p>
                  )}
                </div>

                <div className="border-b border-slate-100 pb-3">
                  <label
                    htmlFor="lastName"
                    className="text-xs font-medium text-slate-400"
                  >
                    Last Name
                  </label>

                  {isEditing ? (
                    <input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      minLength={2}
                      maxLength={50}
                      className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {user.lastName}
                    </p>
                  )}
                </div>

                <div className="border-b border-slate-100 pb-3 sm:col-span-2">
                  <p className="text-xs font-medium text-slate-400">
                    Email Address
                  </p>
                  <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                    {user.email}
                  </p>
                </div>

                <div className="pb-1">
                  <p className="text-xs font-medium text-slate-400">
                    Account Role
                  </p>
                  <p className="mt-1 text-sm font-semibold capitalize text-slate-800">
                    {user.role}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                {isEditing ? (
                  <Fragment key="editing">
                    <button
                      type="submit"
                      disabled={isSaving || !hasChanges}
                      className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSaving ? "Saving..." : "Save Changes"}
                    </button>

                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={isSaving}
                      className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
                    >
                      Cancel
                    </button>
                  </Fragment>
                ) : (
                  <Fragment key="viewing">
                    <button
                      type="button"
                      onClick={handleEdit}
                      className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                      Edit Profile
                    </button>

                    <Link
                      to="/products"
                      className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      Continue Shopping
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      Logout
                    </button>
                  </Fragment>
                )}
              </div>
            </form>
          </div>

          {/* Security Settings */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 md:col-start-2">
            <div className="mb-5">
              <h2 className="font-semibold text-slate-900">Security</h2>
              <p className="mt-1 text-xs text-slate-500">
                Update your account password.
              </p>
            </div>

            {passwordSuccess && (
              <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                {passwordSuccess}
              </p>
            )}

            {passwordError && (
              <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {passwordError}
              </p>
            )}

            <form onSubmit={handlePasswordSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="currentPassword"
                    className="mb-1 block text-xs font-medium text-slate-500"
                  >
                    Current Password
                  </label>
                  <input
                    id="currentPassword"
                    name="currentPassword"
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    required
                    maxLength={72}
                    autoComplete="current-password"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="newPassword"
                    className="mb-1 block text-xs font-medium text-slate-500"
                  >
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    required
                    minLength={8}
                    maxLength={72}
                    autoComplete="new-password"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-1 block text-xs font-medium text-slate-500"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    required
                    minLength={8}
                    maxLength={72}
                    autoComplete="new-password"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div className="mt-10 border-t border-slate-100 pt-5">
                <button
                  type="submit"
                  disabled={isChangingPassword}
                  className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isChangingPassword ? "Updating..." : "Change Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AccountPage;

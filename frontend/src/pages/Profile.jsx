import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  LogOut,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api/api";

function Profile() {
  const savedUser = localStorage.getItem("user");

  let initialUser = null;

  try {
    initialUser = savedUser ? JSON.parse(savedUser) : null;
  } catch (error) {
    console.error("Failed to load user:", error);
  }

  const [user, setUser] = useState(initialUser);

  // EDIT PROFILE
  const [showEdit, setShowEdit] = useState(false);
  const [name, setName] = useState(initialUser?.name || "");
  const [phone, setPhone] = useState(initialUser?.phone || "");

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // CHANGE PASSWORD
  const [showPassword, setShowPassword] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // =========================
  // EDIT PROFILE
  // =========================

  const handleOpenEdit = () => {
    setName(user?.name || "");
    setPhone(user?.phone || "");

    setMessage("");
    setError("");

    setShowEdit(true);
  };

  const handleCloseEdit = () => {
    if (saving) return;

    setShowEdit(false);
    setMessage("");
    setError("");
  };

  const handleSaveProfile = async () => {
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await api.put(
        "/auth/profile",
        {
          name: name.trim(),
          phone: phone.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = response.data.user;

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setUser(updatedUser);
      setMessage("Your details have been updated.");

      setTimeout(() => {
        setShowEdit(false);
        setMessage("");
      }, 1000);
    } catch (err) {
      console.error("Profile update error:", err);

      setError(err.response?.data?.message || "Unable to update your details.");
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // CHANGE PASSWORD
  // =========================

  const handleOpenPassword = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);

    setPasswordMessage("");
    setPasswordError("");

    setShowPassword(true);
  };

  const handleClosePassword = () => {
    if (passwordSaving) return;

    setShowPassword(false);

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setPasswordMessage("");
    setPasswordError("");
  };

  const handleChangePassword = async () => {
    setPasswordError("");
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill all password fields.");
      return;
    }

    if (newPassword.length < 7) {
      setPasswordError("New password must be at least 7 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirm password do not match.");
      return;
    }

    try {
      setPasswordSaving(true);

      const token = localStorage.getItem("token");

      const response = await api.put(
        "/auth/change-password",
        {
          currentPassword,
          newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPasswordMessage(
        response.data.message || "Password changed successfully."
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        setShowPassword(false);
        setPasswordMessage("");
      }, 1200);
    } catch (err) {
      console.error("Change password error:", err);

      setPasswordError(
        err.response?.data?.message || "Unable to change password."
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("authChanged"));

    window.location.href = "/login";
  };

  if (!user) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#f7f6f3] px-5">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-neutral-900">
            Please sign in
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Sign in to view your account.
          </p>

          <Link
            to="/login"
            className="mt-6 inline-flex items-center gap-2 bg-neutral-900 px-6 py-3 text-xs font-semibold tracking-wide text-white uppercase transition hover:bg-[#a8895e] hover:text-black"
          >
            Sign In
            <ArrowRight size={15} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      {/* =========================
          PROFILE PAGE
      ========================= */}

      <main className="min-h-screen bg-[#f7f6f3] text-neutral-900">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
          {/* HEADER */}

          <div className="border-b border-neutral-200 pb-8">
            <p className="text-[10px] font-semibold tracking-[0.25em] text-[#a8895e] uppercase">
              Account
            </p>

            <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  My Account
                </h1>

                <p className="mt-2 text-sm text-neutral-500">
                  Manage your personal information and account security.
                </p>
              </div>

              <Link
                to="/shop"
                className="group flex w-fit items-center gap-2 text-xs font-semibold text-neutral-700 transition hover:text-black"
              >
                Continue Shopping
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* CONTENT */}

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.45fr_0.8fr]">
            {/* =========================
                PERSONAL INFORMATION
            ========================= */}

            <section className="rounded-2xl border border-neutral-200 bg-white">
              <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5 sm:px-8">
                <div>
                  <h2 className="text-base font-semibold">
                    Personal Information
                  </h2>

                  <p className="mt-1 text-xs text-neutral-500">
                    Your basic account details
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="text-xs font-semibold text-neutral-900 underline underline-offset-4 transition hover:text-[#a8895e]"
                >
                  Edit
                </button>
              </div>

              <div className="divide-y divide-neutral-100">
                {/* NAME */}

                <div className="flex items-start gap-4 px-6 py-5 sm:px-8">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100">
                    <UserRound size={16} strokeWidth={1.6} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-medium tracking-wide text-neutral-400 uppercase">
                      Full Name
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {user.name || "Not added"}
                    </p>
                  </div>
                </div>

                {/* EMAIL */}

                <div className="flex items-start gap-4 px-6 py-5 sm:px-8">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100">
                    <Mail size={16} strokeWidth={1.6} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-medium tracking-wide text-neutral-400 uppercase">
                      Email Address
                    </p>

                    <p className="mt-1 text-sm font-medium break-all">
                      {user.email}
                    </p>
                  </div>
                </div>

                {/* PHONE */}

                <div className="flex items-start gap-4 px-6 py-5 sm:px-8">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100">
                    <Phone size={16} strokeWidth={1.6} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-medium tracking-wide text-neutral-400 uppercase">
                      Phone Number
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {user.phone || (
                        <span className="font-normal text-neutral-400">
                          Not added yet
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* =========================
                ACCOUNT SETTINGS
            ========================= */}

            <section className="rounded-2xl border border-neutral-200 bg-white">
              <div className="border-b border-neutral-200 px-6 py-5">
                <h2 className="text-base font-semibold">Account Settings</h2>

                <p className="mt-1 text-xs text-neutral-500">
                  Manage your account
                </p>
              </div>

              <div className="divide-y divide-neutral-100">
                {/* ORDERS */}

                <Link
                  to="/orders"
                  className="group flex items-center justify-between px-6 py-5 transition hover:bg-neutral-50"
                >
                  <div>
                    <p className="text-sm font-medium">My Orders</p>

                    <p className="mt-1 text-xs text-neutral-400">
                      View and track your orders
                    </p>
                  </div>

                  <ArrowRight
                    size={17}
                    className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-neutral-900"
                  />
                </Link>

                {/* PASSWORD */}

                <button
                  type="button"
                  onClick={handleOpenPassword}
                  className="group flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-neutral-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100">
                      <LockKeyhole size={16} strokeWidth={1.6} />
                    </div>

                    <div>
                      <p className="text-sm font-medium">Password</p>

                      <p className="mt-1 text-xs text-neutral-400">
                        Change your account password
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    size={17}
                    className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-neutral-900"
                  />
                </button>

                {/* STATUS */}

                <div className="flex items-center justify-between px-6 py-5">
                  <div>
                    <p className="text-sm font-medium">Account Status</p>

                    <p className="mt-1 text-xs text-neutral-400">
                      Your account is active
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    Active
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* LOGOUT */}

          <div className="mt-6 flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-6 py-5 sm:px-8">
            <div>
              <p className="text-sm font-medium">Sign out</p>

              <p className="mt-1 text-xs text-neutral-400">
                Sign out from your CULTURE444 account
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 text-xs font-semibold text-neutral-700 transition hover:text-red-600"
            >
              <LogOut size={15} />
              Logout
            </button>
          </div>
        </div>
      </main>

      {/* =========================
          EDIT DETAILS MODAL
      ========================= */}

      {showEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-5 backdrop-blur-[2px]">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* HEADER */}

            <div className="border-b border-neutral-200 px-6 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Edit Details</h2>

                  <p className="mt-1 text-xs text-neutral-400">
                    Update your personal information
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCloseEdit}
                  disabled={saving}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900"
                >
                  ×
                </button>
              </div>
            </div>

            {/* FORM */}

            <div className="space-y-5 px-6 py-6">
              <div>
                <label className="text-xs font-medium text-neutral-600">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-2 h-11 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-sm transition outline-none focus:border-neutral-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-neutral-600">
                  Email Address
                </label>

                <input
                  type="email"
                  value={user.email || ""}
                  disabled
                  className="mt-2 h-11 w-full rounded-lg border border-neutral-200 bg-neutral-100 px-3 text-sm text-neutral-400 outline-none"
                />

                <p className="mt-1.5 text-[10px] text-neutral-400">
                  Email cannot be changed here.
                </p>
              </div>

              <div>
                <label className="text-xs font-medium text-neutral-600">
                  Phone Number
                </label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="mt-2 h-11 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-sm transition outline-none focus:border-neutral-900 focus:bg-white"
                />
              </div>

              {message && (
                <p className="rounded-lg bg-green-50 px-3 py-2.5 text-xs text-green-700">
                  {message}
                </p>
              )}

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2.5 text-xs text-red-600">
                  {error}
                </p>
              )}
            </div>

            {/* BUTTONS */}

            <div className="flex gap-3 border-t border-neutral-200 px-6 py-5">
              <button
                type="button"
                onClick={handleCloseEdit}
                disabled={saving}
                className="flex-1 rounded-lg border border-neutral-200 py-3 text-xs font-semibold transition hover:bg-neutral-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSaveProfile}
                disabled={saving}
                className="flex-1 rounded-lg bg-neutral-900 py-3 text-xs font-semibold text-white transition hover:bg-[#a8895e] hover:text-black disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================
          CHANGE PASSWORD MODAL
      ========================= */}

      {showPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-5 backdrop-blur-[2px]">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* HEADER */}

            <div className="border-b border-neutral-200 px-6 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Change Password</h2>

                  <p className="mt-1 text-xs text-neutral-400">
                    Keep your account secure
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClosePassword}
                  disabled={passwordSaving}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900"
                >
                  ×
                </button>
              </div>
            </div>

            {/* PASSWORD FORM */}

            <div className="space-y-5 px-6 py-6">
              {/* CURRENT */}

              <div>
                <label className="text-xs font-medium text-neutral-600">
                  Current Password
                </label>

                <div className="relative mt-2">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Current password"
                    className="h-11 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 pr-11 text-sm transition outline-none focus:border-neutral-900 focus:bg-white"
                  />

                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400 hover:text-neutral-900"
                  >
                    {showCurrentPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              {/* NEW */}

              <div>
                <label className="text-xs font-medium text-neutral-600">
                  New Password
                </label>

                <div className="relative mt-2">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New password"
                    className="h-11 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 pr-11 text-sm transition outline-none focus:border-neutral-900 focus:bg-white"
                  />

                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400 hover:text-neutral-900"
                  >
                    {showNewPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>

                <p className="mt-1.5 text-[10px] text-neutral-400">
                  Minimum 7 characters
                </p>
              </div>

              {/* CONFIRM */}

              <div>
                <label className="text-xs font-medium text-neutral-600">
                  Confirm New Password
                </label>

                <div className="relative mt-2">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="h-11 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 pr-11 text-sm transition outline-none focus:border-neutral-900 focus:bg-white"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400 hover:text-neutral-900"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              {/* MESSAGES */}

              {passwordMessage && (
                <p className="rounded-lg bg-green-50 px-3 py-2.5 text-xs text-green-700">
                  {passwordMessage}
                </p>
              )}

              {passwordError && (
                <p className="rounded-lg bg-red-50 px-3 py-2.5 text-xs text-red-600">
                  {passwordError}
                </p>
              )}
            </div>

            {/* BUTTONS */}

            <div className="flex gap-3 border-t border-neutral-200 px-6 py-5">
              <button
                type="button"
                onClick={handleClosePassword}
                disabled={passwordSaving}
                className="flex-1 rounded-lg border border-neutral-200 py-3 text-xs font-semibold transition hover:bg-neutral-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleChangePassword}
                disabled={passwordSaving}
                className="flex-1 rounded-lg bg-neutral-900 py-3 text-xs font-semibold text-white transition hover:bg-[#a8895e] hover:text-black disabled:opacity-50"
              >
                {passwordSaving ? "Updating..." : "Update Password"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Profile;

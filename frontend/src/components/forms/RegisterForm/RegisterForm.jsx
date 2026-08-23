import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import api from "../../../api/api";

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const getPasswordStrength = () => {
    const { password } = formData;

    if (!password) return { label: "", width: "0%" };

    if (password.length < 6) {
      return { label: "Weak password", width: "30%" };
    }

    if (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[0-9]/.test(password)
    ) {
      return { label: "Strong password", width: "100%" };
    }

    return { label: "Good password", width: "65%" };
  };

  const passwordStrength = getPasswordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { name, email, password, confirmPassword } = formData;

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all the fields.");
      return;
    }

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      console.log("Register response:", response.data);

      setSuccess("Account created successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      console.log("Register error:", err);

      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    "Fast and simple checkout",
    "Track your orders easily",
    "Your account stays secure",
  ];

  return (
    <div className="flex min-h-[calc(100vh-96px)] items-center justify-center bg-[#f8fafc] px-4 py-8 sm:py-12">
      <div className="w-full max-w-5xl">
        <div className="grid overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.10)] lg:grid-cols-2">
          {/* Left Side */}
          <div className="relative hidden overflow-hidden bg-[#172033] p-12 text-white lg:flex">
            <div className="absolute -top-28 -right-28 h-80 w-80 rounded-full bg-amber-400/10" />
            <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-blue-500/10" />

            <div className="relative z-10 flex w-full flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-slate-900">
                    <ShoppingBag size={22} strokeWidth={2.3} />
                  </div>

                  <span className="text-xl font-bold tracking-tight">
                    CULTURE
                    <span className="text-amber-400">444</span>
                  </span>
                </div>

                <div className="mt-20">
                  <p className="mb-4 text-sm font-semibold tracking-[0.16em] text-amber-400">
                    JOIN CULTURE444
                  </p>

                  <h1 className="text-4xl leading-[1.08] font-bold tracking-tight xl:text-5xl">
                    Your next
                    <br />
                    <span className="text-slate-300">favorite thing</span>
                    <br />
                    is waiting.
                  </h1>

                  <p className="mt-6 max-w-md leading-7 text-slate-400">
                    Create your account and discover products picked for
                    everyday life. Shopping should be simple, personal, and
                    enjoyable.
                  </p>
                </div>
              </div>

              <div className="mt-12 space-y-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-amber-400" />
                    <span className="text-sm text-slate-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="px-6 py-9 sm:px-10 sm:py-11 lg:px-12">
            <div className="mx-auto max-w-md">
              {/* Mobile Logo */}
              <div className="mb-7 flex items-center justify-center gap-2 lg:hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                  <ShoppingBag size={20} />
                </div>

                <span className="text-xl font-bold text-slate-900">
                  CULTURE
                  <span className="text-amber-500">444</span>
                </span>
              </div>

              {/* Heading */}
              <div className="mb-7">
                <p className="mb-2 text-sm font-semibold text-amber-600">
                  CREATE ACCOUNT
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-[34px]">
                  Create your account
                </h2>

                <p className="mt-2.5 text-slate-500">
                  Join CULTURE444 and start shopping today.
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Success */}
              {success && (
                <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-600">
                  <CheckCircle2 size={17} />
                  {success}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4.5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Full name
                  </label>

                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      className="h-13.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-4 pl-11.5 text-slate-800 transition-all outline-none placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="h-13.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-4 pl-11.5 text-slate-800 transition-all outline-none placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      autoComplete="new-password"
                      className="h-13.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-12 pl-11.5 text-slate-800 transition-all outline-none placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-1/2 right-4 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  {/* Password Strength */}
                  {formData.password && (
                    <div className="mt-2">
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-amber-500 transition-all duration-300"
                          style={{
                            width: passwordStrength.width,
                          }}
                        />
                      </div>

                      <p className="mt-1.5 text-xs text-slate-400">
                        {passwordStrength.label}
                      </p>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Confirm password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      className="h-13.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-12 pl-11.5 text-slate-800 transition-all outline-none placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute top-1/2 right-4 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group mt-2 flex h-13.5 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 font-semibold text-white shadow-lg shadow-slate-900/10 transition-all hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create account
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>

              {/* Login */}
              <div className="mt-7 text-center">
                <p className="text-sm text-slate-500">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-slate-900 transition-colors hover:text-amber-600"
                  >
                    Sign in
                  </Link>
                </p>
              </div>

              {/* Terms */}
              <p className="mt-6 text-center text-xs leading-5 text-slate-400">
                By creating an account, you agree to our Terms of Service and
                Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;

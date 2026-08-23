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
} from "lucide-react";
import api from "../../../api/api";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    emailOrPhone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { emailOrPhone, password } = formData;

    if (!emailOrPhone.trim() || !password) {
      setError("Please enter your email/phone number and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        emailOrPhone: emailOrPhone.trim(),
        password,
      });

      console.log("Login response:", response.data);

      // Save authentication
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Notify navbar and other components
      window.dispatchEvent(new Event("authChanged"));

      // Admin / User redirect
      if (response.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.log("Login error:", err);
      console.log("Backend response:", err.response?.data);

      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    "Fast and simple checkout",
    "Keep track of your orders",
    "Your account stays secure",
  ];

  return (
    <div className="flex min-h-[calc(100vh-96px)] items-center justify-center bg-[#f8fafc] px-4 py-8 sm:py-12">
      <div className="w-full max-w-5xl">
        <div className="grid overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.10)] lg:grid-cols-2">
          {/* ================= LEFT SIDE ================= */}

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
                    WELCOME BACK
                  </p>

                  <h1 className="text-4xl leading-[1.08] font-bold tracking-tight xl:text-5xl">
                    Good to see
                    <br />
                    <span className="text-slate-300">you again.</span>
                  </h1>

                  <p className="mt-6 max-w-md leading-7 text-slate-400">
                    Sign in to continue shopping, discover new products, and
                    keep everything you love in one place.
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

          {/* ================= RIGHT SIDE ================= */}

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

              <div className="mb-8">
                <p className="mb-2 text-sm font-semibold text-amber-600">
                  SIGN IN
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-[34px]">
                  Welcome back
                </h2>

                <p className="mt-2.5 text-slate-500">
                  Sign in to your account to continue shopping.
                </p>
              </div>

              {/* Error */}

              {error && (
                <div className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* ================= FORM ================= */}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email OR Phone */}

                <div>
                  <label
                    htmlFor="emailOrPhone"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email address or phone number
                  </label>

                  <div className="relative">
                    <Mail
                      className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                      size={18}
                    />

                    <input
                      id="emailOrPhone"
                      name="emailOrPhone"
                      type="text"
                      value={formData.emailOrPhone}
                      onChange={handleChange}
                      placeholder="you@example.com or 98XXXXXXXX"
                      autoComplete="username"
                      className="h-13.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-4 pl-11.5 text-slate-800 transition-all outline-none placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                    />
                  </div>
                </div>

                {/* Password */}

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="text-sm font-semibold text-slate-700"
                    >
                      Password
                    </label>

                    <button
                      type="button"
                      className="text-xs font-semibold text-amber-600 transition hover:text-amber-700"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative">
                    <LockKeyhole
                      className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                      size={18}
                    />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="h-13.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-12 pl-11.5 text-slate-800 transition-all outline-none placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-1/2 right-4 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}

                <label className="flex cursor-pointer items-center gap-2 select-none">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                  />

                  <span className="text-sm text-slate-500">Remember me</span>
                </label>

                {/* Login Button */}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-13.5 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 font-semibold text-white shadow-lg shadow-slate-900/10 transition-all hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>

              {/* Register */}

              <div className="mt-8 text-center">
                <p className="text-sm text-slate-500">
                  Don't have an account?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-slate-900 transition-colors hover:text-amber-600"
                  >
                    Create an account
                  </Link>
                </p>
              </div>

              {/* Terms */}

              <p className="mt-6 text-center text-xs leading-5 text-slate-400">
                By continuing, you agree to our Terms of Service and Privacy
                Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

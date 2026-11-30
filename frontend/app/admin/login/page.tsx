
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginRequest, forgotPasswordRequest, resetPasswordRequest } from "@/lib/api";
import { setToken } from "@/lib/auth";

type Mode = "login" | "forgot" | "reset";

export default function AdminLogin() {
  const [mode, setMode] = useState<Mode>("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("expired")
    ) {
      setInfo("Your session expired. Please log in again to continue.");
    }
  }, []);

  const inputCls =
    "w-full px-4 py-2.5 bg-white border border-[#D8CCB2] rounded-lg focus:outline-none focus:border-[#B4532A] focus:ring-1 focus:ring-[#B4532A] text-[#171717] placeholder:text-gray-400 text-sm transition";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await loginRequest(username.trim(), password.trim());
      if (!data.access_token)
        throw new Error("No access token received from server");

      setToken(data.access_token);
      router.push("/admin/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to connect to backend server");
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setInfo("");

    try {
      await forgotPasswordRequest(username.trim() || undefined);
      setInfo(
        "A verification code was emailed to the site owner. Enter it below with your new password."
      );
      setMode("reset");
    } catch (err: any) {
      setError(err.message || "Could not send the reset code.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setInfo("");

    try {
      await resetPasswordRequest(code.trim(), newPassword);
      setInfo("Password reset ✓ You can now log in with your new password.");
      setPassword("");
      setCode("");
      setNewPassword("");
      setMode("login");
    } catch (err: any) {
      setError(err.message || "Reset failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3E7] flex items-center justify-center p-4 text-[#171717] font-sans">
      <div className="w-full max-w-md p-8 bg-[#F1EAD5] border border-[#B4532A]/20 rounded-xl shadow-xl">
        <h1 className="text-2xl font-bold text-[#B4532A] mb-6 text-center tracking-wide">
          {mode === "login"
            ? "Admin Login"
            : mode === "forgot"
              ? "Reset Password"
              : "Enter Reset Code"}
        </h1>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded-lg text-red-700 text-xs font-mono break-words">
            {error}
          </div>
        )}

        {info && (
          <div className="mb-4 p-3 bg-[#B4532A]/10 border border-[#B4532A]/30 rounded-lg text-[#8E3D20] text-xs font-mono break-words">
            {info}
          </div>
        )}

        {mode === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="you@example.com"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputCls}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[#B4532A] hover:bg-[#963F20] text-white font-bold rounded-lg transition duration-200 disabled:opacity-50 text-sm shadow-md"
            >
              {loading ? "Signing in..." : "Login"}
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("forgot");
                setError("");
                setInfo("");
              }}
              className="w-full text-xs text-[#555555] hover:text-[#B4532A] transition"
            >
              Forgot password?
            </button>
          </form>
        )}

        {mode === "forgot" && (
          <form onSubmit={handleForgot} className="space-y-4">
            <p className="text-xs text-[#555555]">
              Enter your account email. A 6-digit verification code will be
              emailed to the owner’s address.
            </p>

            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">
                Email
              </label>
              <input
                type="email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="you@example.com"
                className={inputCls}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[#B4532A] hover:bg-[#963F20] text-white font-bold rounded-lg transition duration-200 disabled:opacity-50 text-sm"
            >
              {loading ? "Sending..." : "Send Code"}
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
                setInfo("");
              }}
              className="w-full text-xs text-[#555555] hover:text-[#B4532A] transition"
            >
              Back to login
            </button>
          </form>
        )}

        {mode === "reset" && (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">
                Verification Code
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="6-digit code"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">
                New Password
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className={inputCls}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[#B4532A] hover:bg-[#963F20] text-white font-bold rounded-lg transition duration-200 disabled:opacity-50 text-sm"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
                setInfo("");
              }}
              className="w-full text-xs text-[#555555] hover:text-[#B4532A] transition"
            >
              Back to login
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

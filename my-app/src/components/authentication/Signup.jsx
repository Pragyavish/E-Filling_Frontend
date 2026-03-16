import React, { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:3000/api/v1/user";

export default function SignUp() {
  const [role, setRole] = useState("user");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [terms, setTerms] = useState(false);

  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    setMessage("");
  }, [role, username, email, mobile, password, otp, terms]);

  /* ---------- SEND OTP ---------- */
  const handleSendOtp = async () => {
    if (!email) return setError("Email is required");

    try {
      setLoading(true);
      const res = await axios.post(`${API}/send-otp`, {
        sendBy: email,
      });

      setIsOtpSent(true);
      setMessage(res.data.message || "OTP sent successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  /* ---------- VERIFY OTP ---------- */
  const handleVerifyOtp = async () => {
    if (!otp) return setError("OTP is required");

    try {
      setLoading(true);
      const res = await axios.post(`${API}/verify-otp`, {
        sendBy: email,
        otp,
      });

      setIsOtpVerified(true);
      setMessage(res.data.message || "OTP verified successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  /* ---------- SIGNUP ---------- */
  const handleSignup = async (e) => {
    e.preventDefault();

    if (!terms) return setError("Accept Terms & Conditions");
    if (!isOtpVerified) return setError("Verify OTP first");

    try {
      setLoading(true);
      const res = await axios.post(`${API}/signup`, {
        Username: username,
        email,
        password,
        mobile: Number(mobile),
        role,                 // only "user" allowed publicly
        isemailverified: true,
      });

      setMessage(res.data.message || "Account created successfully 🎉");

      // reset
      setUsername("");
      setEmail("");
      setPassword("");
      setMobile("");
      setOtp("");
      setTerms(false);
      setIsOtpSent(false);
      setIsOtpVerified(false);
      setRole("user");

    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-300 via-indigo-400 to-pink-300 p-4">
      <div className="w-[420px] bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl px-8 py-10 text-black">

        <h2 className="text-2xl font-semibold text-center mb-1">
          Create Account
        </h2>

        {message && <p className="text-green-700 text-sm text-center">{message}</p>}
        {error && <p className="text-red-600 text-sm text-center">{error}</p>}

        <form className="space-y-4 mt-4" onSubmit={handleSignup}>

          {/* ROLE (PUBLIC ONLY USER) */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-white/20"
          >
            <option value="user">User</option>
            <option value="employee">Employee</option>
            <option value="subadmin">Sub Admin</option>
            <option value="admin">Admin</option>
          </select>


          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            disabled={isOtpSent}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20"
          />

          <button
            type="button"
            onClick={handleSendOtp}
            disabled={isOtpSent || loading}
            className="w-full py-2 rounded-lg bg-indigo-400 disabled:opacity-60"
          >
            {isOtpSent ? "OTP Sent" : "Send OTP"}
          </button>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="OTP"
              value={otp}
              disabled={!isOtpSent || isOtpVerified}
              onChange={(e) => setOtp(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg bg-white/20"
            />
            <button
              type="button"
              onClick={handleVerifyOtp}
              disabled={!isOtpSent || isOtpVerified || loading}
              className="px-4 rounded-lg bg-green-400 disabled:opacity-60"
            >
              {isOtpVerified ? "Verified" : "Verify"}
            </button>
          </div>

          <input
            type="tel"
            placeholder="Mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20"
          />

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
            />
            <span className="text-sm">I agree to Terms & Conditions</span>
          </div>

          <button
            type="submit"
            disabled={!isOtpVerified || loading}
            className="w-full py-3 rounded-lg bg-cyan-400 disabled:opacity-60"
          >
            Create Account
          </button>

        </form>
      </div>
    </div>
  );
}

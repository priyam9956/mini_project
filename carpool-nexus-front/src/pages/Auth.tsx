declare global {
  interface Window {
    recaptchaVerifier: any;
    confirmationResult: any;
  }
}

import React, { useState } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { firebaseConfig } from "../firebaseConfig";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const Auth: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");

  const setupRecaptcha = async () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        { size: "invisible" }
      );
      await window.recaptchaVerifier.render();
    }
  };

  const sendOTP = async () => {
    if (!phoneNumber) return alert("Enter mobile number");

    await setupRecaptcha();

    try {
      const formattedPhone = "+91" + phoneNumber;
      const appVerifier = window.recaptchaVerifier;
      const result = await signInWithPhoneNumber(
        auth,
        formattedPhone,
        appVerifier
      );

      window.confirmationResult = result;
      alert("OTP sent ✅");
    } catch (err) {
      console.error(err);
      alert("Failed to send OTP ❌");
    }
  };

  const verifyOTP = async () => {
    if (!otp) return alert("Enter OTP");

    try {
      const result = await window.confirmationResult.confirm(otp);
      const idToken = await result.user.getIdToken();

      const apiBase = (import.meta as any).env.VITE_FIREBASE_API_URL || "http://localhost:4000";
      const resp = await fetch(`${apiBase}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
        credentials: "include",
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.message || "OTP verification failed");
      }

      const data = await resp.json();
      if (data?.token) {
        localStorage.setItem("token", data.token);
      }
      alert("OTP Verified ✅ " + (result.user.phoneNumber || ""));
    } catch (error) {
      alert("Invalid OTP ❌");
    }
  };

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center gap-4">
      <input
        type="text"
        placeholder="Enter Mobile Number"
        onChange={(e) => setPhoneNumber(e.target.value)}
      />

      <button onClick={sendOTP}>Send OTP</button>

      <input
        type="text"
        placeholder="Enter OTP"
        onChange={(e) => setOtp(e.target.value)}
      />

      <button onClick={verifyOTP}>Verify OTP</button>

      <div id="recaptcha-container"></div>
    </div>
  );
};

export default Auth;

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BsPerson } from "react-icons/bs";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../lib/firebase";

interface ModalLoginProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ModalLogin({ isOpen, onClose }: ModalLoginProps) {
  const router = useRouter();
  const [view, setView] = useState<"login" | "signup" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const switchView = (nextView: "login" | "signup" | "reset") => {
    setError(null);
    setMessage(null);
    setView(nextView);
  };

  const handleClose = () => {
    onClose();
    switchView("login");
    setEmail("");
    setPassword("");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/for-you");
    } catch (err: any) {
      setError("Login failed. Please check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/for-you");
    } catch (err: any) {
      setError(err.message || "Sign up failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      router.push("/for-you");
    } catch (err) {
      setError("Google sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, "guest@gmail.com", "guest123");
      router.push("/for-you");
    } catch (err) {
      setError("Guest login failed. Make sure the guest account exists in Firebase.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset link sent! Check your inbox.");
    } catch (err) {
      setError("Could not send reset email. Check the address and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth__wrapper">
      <div className="auth">
        {view === "reset" ? (
          <>
            <div className="auth__content">
              <div className="auth__title">Reset your password</div>
              {error && <div className="auth__error">{error}</div>}
              {message && <div className="auth__success">{message}</div>}
              <form className="auth__main--form" onSubmit={handlePasswordReset}>
                <input
                  className="auth__main--input"
                  type="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="btn" type="submit" disabled={loading}>
                  <span>{loading ? "Sending..." : "Send reset password link"}</span>
                </button>
              </form>
            </div>
            <button
              type="button"
              onClick={() => switchView("login")}
              className="auth__switch--btn"
            >
              Go to login
            </button>
          </>
        ) : view === "signup" ? (
          <>
            <div className="auth__content">
              <div className="auth__title">Sign up to Summarist</div>
              {error && <div className="auth__error">{error}</div>}
              <button
                type="button"
                className="btn google__btn--wrapper"
                onClick={handleGoogleLogin}
                disabled={loading}
              >
                <figure className="google__icon--mask">
                  <Image
                    src="/google.png"
                    width={50}
                    height={50}
                    style={{ width: "50%", height: "auto" }}
                    alt="Google icon"
                  />
                </figure>
                <div>Sign up with Google</div>
              </button>
              <div className="auth__separator">
                <span className="auth__separator--text">or</span>
              </div>
              <form className="auth__main--form" onSubmit={handleSignup}>
                <input
                  className="auth__main--input"
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  className="auth__main--input"
                  type="password"
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button className="btn" type="submit" disabled={loading}>
                  <span>{loading ? "Signing up..." : "Sign up"}</span>
                </button>
              </form>
            </div>
            <button
              type="button"
              onClick={() => switchView("login")}
              className="auth__switch--btn"
            >
              Already have an account?
            </button>
          </>
        ) : (
          <>
            <div className="auth__content">
              <div className="auth__title">Log in to Summarist</div>
              {error && <div className="auth__error">{error}</div>}
              <button
                type="button"
                className="btn guest__btn--wrapper"
                onClick={handleGuestLogin}
                disabled={loading}
              >
                <figure className="google__icon--mask guest__icon--mask">
                  <BsPerson />
                </figure>
                <div>Login as a Guest</div>
              </button>
              <div className="auth__separator">
                <span className="auth__separator--text">or</span>
              </div>
              <button
                type="button"
                className="btn google__btn--wrapper"
                onClick={handleGoogleLogin}
                disabled={loading}
              >
                <figure className="google__icon--mask">
                  <Image
                    src="/google.png"
                    width={50}
                    height={50}
                    style={{ width: "50%", height: "auto" }}
                    alt="Google icon"
                  />
                </figure>
                <div>Login with Google</div>
              </button>
              <div className="auth__separator">
                <span className="auth__separator--text">or</span>
              </div>
              <form className="auth__main--form" onSubmit={handleLogin}>
                <input
                  className="auth__main--input"
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  className="auth__main--input"
                  type="password"
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button className="btn" type="submit" disabled={loading}>
                  <span>{loading ? "Logging in..." : "Login"}</span>
                </button>
              </form>
            </div>
            <button
              type="button"
              className="auth__forgot--password"
              style={{ textAlign: "center", width: "100%", display: "block" }}
              onClick={() => switchView("reset")}
            >
              Forgot your password?
            </button>
            <button
              type="button"
              onClick={() => switchView("signup")}
              className="auth__switch--btn"
            >
              Don't have an account?
            </button>
          </>
        )}
        <button
          type="button"
          onClick={handleClose}
          className="auth__close--btn"
          aria-label="Close modal"
        >
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="0"
            viewBox="0 0 24 24"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.2253 4.81108C5.83477 4.42056 5.20161 4.42056 4.81108 4.81108C4.42056 5.20161 4.42056 5.83477 4.81108 6.2253L10.5858 12L4.81114 17.7747C4.42062 18.1652 4.42062 18.7984 4.81114 19.1889C5.20167 19.5794 5.83483 19.5794 6.22535 19.1889L12 13.4142L17.7747 19.1889C18.1652 19.5794 18.7984 19.5794 19.1889 19.1889C19.5794 18.7984 19.5794 18.1652 19.1889 17.7747L13.4142 12L19.189 6.2253C19.5795 5.83477 19.5795 5.20161 19.189 4.81108C18.7985 4.42056 18.1653 4.42056 17.7748 4.81108L12 10.5858L6.2253 4.81108Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
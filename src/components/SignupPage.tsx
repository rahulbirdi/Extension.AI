import React from "react";
import AuthPages from "./AuthPages";
import { User } from "../types";

interface SignupPageProps {
  onAuthSuccess: (user: User) => void;
  setView: (view: string) => void;
}

export default function SignupPage({ onAuthSuccess, setView }: SignupPageProps) {
  return (
    <AuthPages
      initialMode="signup"
      onAuthSuccess={onAuthSuccess}
      setView={setView}
    />
  );
}

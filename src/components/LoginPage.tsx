import React from "react";
import AuthPages from "./AuthPages";
import { User } from "../types";

interface LoginPageProps {
  onAuthSuccess: (user: User) => void;
  setView: (view: string) => void;
}

export default function LoginPage({ onAuthSuccess, setView }: LoginPageProps) {
  return (
    <AuthPages
      initialMode="login"
      onAuthSuccess={onAuthSuccess}
      setView={setView}
    />
  );
}

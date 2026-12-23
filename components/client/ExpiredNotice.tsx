"use client";

import { useSearchParams } from "next/navigation";
import { LoginForm } from "@/components/client/LoginForm";

export function ExpiredNotice() {
  const expired = useSearchParams().get("expired") === "1";
  return <LoginForm expired={expired} />;
}

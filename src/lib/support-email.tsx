import { useEffect, useState } from "react";

// Assembled only in the browser after mount so the address never appears
// in source files, bundles as one string, or server-rendered HTML.
const PARTS = ["c2NoYXZlenNhaWZl", "Z21haWwuY29t"];

function decode(s: string): string {
  return typeof atob === "function" ? atob(s) : "";
}

export function useSupportEmail(): string {
  const [email, setEmail] = useState("");
  useEffect(() => {
    setEmail(`${decode(PARTS[0] ?? "")}${String.fromCharCode(64)}${decode(PARTS[1] ?? "")}`);
  }, []);
  return email;
}

export function SupportEmailLink({ className }: { className?: string }) {
  const email = useSupportEmail();
  if (!email) return <span className={className}>…</span>;
  return (
    <a href={`mailto:${email}`} className={className}>
      <strong>{email}</strong>
    </a>
  );
}

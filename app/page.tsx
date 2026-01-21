"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";

export default function Home() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    // Check token in localStorage for initial load
    const token = typeof window !== "undefined" 
      ? localStorage.getItem("auth-token") 
      : null;

    // Auto-redirect based on auth status
    if (isAuthenticated || token) {
      router.push("/home");
    } else {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-base text-text-secondary">Loading...</div>
    </main>
  );
}

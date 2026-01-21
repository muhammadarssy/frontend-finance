"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    const publicRoutes = ["/login", "/register", "/forgot-password"];
    const isPublicRoute = publicRoutes.includes(pathname);

    // Check if token exists in localStorage (for initial load)
    const token = typeof window !== "undefined" 
      ? localStorage.getItem("auth-token") 
      : null;

    if (!isAuthenticated && !isPublicRoute) {
      // If no token, redirect to login
      if (!token) {
        router.push("/login");
      }
    } else if (isAuthenticated && isPublicRoute) {
      router.push("/home");
    }
  }, [isAuthenticated, pathname, router]);

  // Don't render children if redirecting
  if (!isAuthenticated && !["/login", "/register", "/forgot-password"].includes(pathname)) {
    return null;
  }

  if (isAuthenticated && ["/login", "/register", "/forgot-password"].includes(pathname)) {
    return null;
  }

  return <>{children}</>;
}

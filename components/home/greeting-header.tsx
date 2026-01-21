"use client";

import { useAuthStore } from "@/stores/auth-store";

export function GreetingHeader() {
  const user = useAuthStore((state) => state.user);
  const hour = new Date().getHours();
  
  let greeting = "Good evening";
  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  }

  const userName = user?.name || "User";

  return (
    <div className="mb-12">
      <h1 className="text-2xl mb-2">
        {greeting}, {userName}
      </h1>
      <p className="text-base text-text-secondary">
        Here&apos;s your financial overview
      </p>
    </div>
  );
}

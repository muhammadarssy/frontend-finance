import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "large";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "h-11 px-6 transition-colors duration-150",
          "focus:outline-2 focus:outline-black dark:focus:outline-white focus:outline-offset-2",
          {
            "bg-black text-white hover:bg-[#171717] dark:bg-white dark:text-black dark:hover:bg-[#fafafa]":
              variant === "primary",
            "border border-border hover:bg-surface": variant === "secondary",
            "hover:bg-surface": variant === "ghost",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };

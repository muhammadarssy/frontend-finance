"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Sheet({ open, onOpenChange, children }: SheetProps) {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={() => onOpenChange(false)}
      />
      {/* Sheet Content */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border rounded-t-lg max-h-[80vh] overflow-y-auto">
        <div className="p-6">{children}</div>
      </div>
    </>
  );
}

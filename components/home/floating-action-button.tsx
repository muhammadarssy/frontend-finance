"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { QuickAddSheet } from "./quick-add-sheet";

export function FloatingActionButton() {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setSheetOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-black text-white dark:bg-white dark:text-black rounded-full flex items-center justify-center shadow-lg hover:opacity-80 transition-opacity z-40"
        aria-label="Quick add"
      >
        <Plus className="w-6 h-6" />
      </button>
      <QuickAddSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </>
  );
}

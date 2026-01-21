"use client";

import { useState } from "react";
import Link from "next/link";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/constants/categories";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function CategoriesPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <Link
        href="/settings"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="mb-12">
        <h1 className="text-2xl mb-2">Categories</h1>
        <p className="text-base text-text-secondary">
          Manage your expense and income categories
        </p>
      </div>

      <div className="space-y-8">
        {/* Expense Categories */}
        <div>
          <h2 className="text-xl mb-4">Expense Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXPENSE_CATEGORIES.map((category) => (
              <Card key={category.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{category.icon}</span>
                      <p className="text-base">{category.name}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Income Categories */}
        <div>
          <h2 className="text-xl mb-4">Income Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INCOME_CATEGORIES.map((category) => (
              <Card key={category.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{category.icon}</span>
                      <p className="text-base">{category.name}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center py-8">
          <p className="text-sm text-text-secondary mb-4">
            Custom categories will be available in a future update
          </p>
        </div>
      </div>
    </div>
  );
}

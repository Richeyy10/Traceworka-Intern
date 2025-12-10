"use client";

import React from "react";

export interface ToastProps {
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
}

export function Toast({ title, description, variant = "default" }: ToastProps) {
  return (
    <div
      className={`pointer-events-auto mb-2 max-w-sm w-full rounded-lg p-4 shadow-lg transition-all animate-slide-in bg-white border ${
        variant === "destructive" ? "border-red-600 bg-red-50 text-red-900" : "border-gray-300 bg-gray-50 text-gray-900"
      }`}
    >
      {title && <p className="font-semibold text-sm">{title}</p>}
      {description && <p className="text-xs opacity-90 mt-1">{description}</p>}
    </div>
  );
}

export function ToastTitle({ children }: { children: React.ReactNode }) {
  return <p className="font-semibold text-sm">{children}</p>;
}

export function ToastDescription({ children }: { children: React.ReactNode }) {
  return <p className="text-xs opacity-90 mt-1">{children}</p>;
}

export function ToastClose() {
  return null;
}

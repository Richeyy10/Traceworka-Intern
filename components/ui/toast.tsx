"use client";

import * as React from "react";
import { ToastProvider } from "./toast-provider";
import { Toast, ToastClose, ToastDescription, ToastTitle } from "./toast-primitive";

export function Toaster({ children }: { children?: React.ReactNode }) {
  return (
    <ToastProvider>
      {children}
    </ToastProvider>
  );
}

export { Toast, ToastTitle, ToastDescription, ToastClose };

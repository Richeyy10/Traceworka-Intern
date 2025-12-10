import * as React from "react";

type ToastType = {
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
};

export function useToast() {
  function toast(props: ToastType) {
    const event = new CustomEvent("show-toast", { detail: props });
    window.dispatchEvent(event);
  }

  return { toast };
}

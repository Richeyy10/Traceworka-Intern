"use client";

import * as React from "react";
import { Toast } from "./toast-primitive";

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = React.useState<any[]>([]);

    React.useEffect(() => {
        const handler = (e: any) => {
            setToasts((prev) => [...prev, e.detail]);
            setTimeout(() => {
                setToasts((prev) => prev.slice(1));
            }, 3500);
        };

        window.addEventListener("show-toast", handler);
        return () => window.removeEventListener("show-toast", handler);
    }, []);

    return (
        <>
            {children}
            <div className="fixed top-1/2 left-1/2 z-50 flex flex-col items-center -translate-x-1/2 -translate-y-1/2">
                {toasts.map((t, i) => (
                    <Toast
                        key={i}
                        title={t.title}
                        description={t.description}
                        variant={t.variant}
                    />
                ))}
            </div>

        </>
    );
}

export function ToastViewport() {
    return null; // Not needed because ToastProvider handles viewport
}

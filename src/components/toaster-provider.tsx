"use client";

import { Toaster } from "react-hot-toast";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function AppToaster() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: isDark ? "#13121F" : "#FFFFFF",
          color: isDark ? "#F5F3F7" : "#1A1A2E",
          border: isDark ? "1px solid #242235" : "1px solid #E5E7EB",
          boxShadow: isDark
            ? "0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5)"
            : "0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)",
          borderRadius: "14px",
          padding: "12px 16px",
          fontSize: "13px",
          fontWeight: 600,
        },
        success: {
          iconTheme: {
            primary: isDark ? "#10B981" : "#059669",
            secondary: isDark ? "#13121F" : "#FFFFFF",
          },
        },
        error: {
          iconTheme: {
            primary: isDark ? "#EF4444" : "#DC3545",
            secondary: isDark ? "#13121F" : "#FFFFFF",
          },
        },
      }}
    />
  );
}

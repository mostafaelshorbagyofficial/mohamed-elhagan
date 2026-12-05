"use client";

import { useEffect, type ReactNode } from "react";

export default function ArabicLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = "ar";
    html.dir = "rtl";
    return () => {
      html.lang = "en";
      html.dir = "ltr";
    };
  }, []);

  return <>{children}</>;
}

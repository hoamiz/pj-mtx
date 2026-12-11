"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { hasAnalytics } from "@/config/site";

export function GaPageViews() {
  const pathname = usePathname();

  useEffect(() => {
    if (!hasAnalytics) {
      return;
    }

    window.gtag?.("event", "page_view", {
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname]);

  return null;
}

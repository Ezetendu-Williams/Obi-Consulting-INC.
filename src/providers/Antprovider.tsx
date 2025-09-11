"use client"

import { ConfigProvider, theme } from "antd";
import React, { ReactNode, useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";

export default function AntProvider({children}: {children: ReactNode}) {
    const { defaultAlgorithm, darkAlgorithm } = theme;
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme?.includes("dark");

    const [primaryColor, setPrimaryColor] = useState<string | undefined>(undefined);

    useEffect(() => {
      if (typeof window === 'undefined') return;
      const root = document.documentElement;
      const value = getComputedStyle(root).getPropertyValue('--color-primary').trim();
      // Fallback to --primary if --color-primary is not defined
      const fallback = getComputedStyle(root).getPropertyValue('--primary').trim();
      setPrimaryColor(value || fallback || undefined);
    }, [resolvedTheme]);
  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? darkAlgorithm : defaultAlgorithm,
        components: {
        },
        token: {
          colorPrimary: primaryColor,
          colorBgContainer: "transparent",
          colorBgElevated: "transparent"
        },
      }}
    >
        {children}
    </ConfigProvider>
  );
}

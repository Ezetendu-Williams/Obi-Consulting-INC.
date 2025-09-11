"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"

const themes = [
  "light",
  "dark",
  "light-blue",
  "light-green", 
  "light-purple",
  "dark-blue",
  "dark-green",
  "dark-purple"
];

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider 
      themes={["light", "dark"]}
      enableSystem
      defaultTheme="system"
      attribute="class"
      {...props}
    >
      <ThemeVariantSync />
      {children}
    </NextThemesProvider>
  )
}

function ThemeVariantSync() {
  const { resolvedTheme } = useTheme();
  const [version, setVersion] = React.useState(0);
  React.useEffect(() => {
    if (typeof document === 'undefined') return;
    const classList = document.documentElement.classList;
    const allVariants = [
      "light-blue",
      "light-green",
      "light-purple",
      "dark-blue",
      "dark-green",
      "dark-purple",
    ];

    const base = resolvedTheme === 'dark' ? 'dark' : 'light';
    // Prefer per-mode saved variant; fallback to generic; fallback to default for base
    const perModeKey = `theme-variant-${base}`;
    const perMode = typeof window !== 'undefined' ? window.localStorage.getItem(perModeKey) || '' : '';
    const generic = typeof window !== 'undefined' ? window.localStorage.getItem('theme-variant') || '' : '';
    const fallback = base === 'dark' ? 'dark-blue' : 'light-blue';
    const selected = allVariants.includes(perMode) && perMode.startsWith(base)
      ? perMode
      : allVariants.includes(generic) && generic.startsWith(base)
        ? generic
        : fallback;

    classList.remove(...allVariants);
    classList.add(selected);
  }, [resolvedTheme, version]);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const onStorage = () => setVersion((v) => v + 1);
    const onVariantChanged = () => setVersion((v) => v + 1);
    window.addEventListener('storage', onStorage);
    window.addEventListener('theme-variant-changed', onVariantChanged as EventListener);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('theme-variant-changed', onVariantChanged as EventListener);
    };
  }, []);
  return null;
}
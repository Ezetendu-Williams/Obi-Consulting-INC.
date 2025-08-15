"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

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
      themes={themes}
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}
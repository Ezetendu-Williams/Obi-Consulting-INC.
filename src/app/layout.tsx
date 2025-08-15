import "./globals.css";
import "react-toastify/dist/ReactToastify.css";

import type { Metadata } from "next";
import { Outfit, Poppins, Space_Grotesk } from "next/font/google";
import { METADATA } from "@/configs/Metadata";
import { AppContextProvider } from "@/contexts/AppContext";
import { ViewTransitions } from "next-view-transitions";
import { ToastContainer } from "react-toastify";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { ReactNode } from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import AntProvider from "@/providers/Antprovider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = METADATA;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`w-screen min-h-screen overflow-x-hidden ${outfit.variable} ${poppins.variable} ${spaceGrotesk.variable} antialiased`}
        >
          <AppContextProvider>
            <AntProvider>
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
              >
                <AntdRegistry>{children}</AntdRegistry>
                <ToastContainer />
              </ThemeProvider>
            </AntProvider>
          </AppContextProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}

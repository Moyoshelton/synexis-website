import type { Metadata } from "next";
import Script from "next/script";
import RouteScrollManager from "@/components/layout/RouteScrollManager";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://synexistech.co.zw"),
  title: {
    default: "Synexis Technologies | Beyond the Expected",
    template: "%s | Synexis Technologies",
  },
  description:
    "Synexis Technologies engineers intelligent digital solutions, business systems and software that help organisations move forward.",
  applicationName: "Synexis Technologies",
  keywords: [
    "Synexis Technologies",
    "software engineering",
    "digital transformation",
    "business systems",
    "Zimbabwe technology",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="16aBWBJGrFCV7NzttXhW4Q"
          strategy="beforeInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <RouteScrollManager />
        {children}
      </body>
    </html>
  );
}

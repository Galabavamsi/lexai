import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";

export const metadata: Metadata = {
  title: "LexAI — Legal Intelligence Platform",
  description: "Legal Intelligence & Courtroom Simulation Platform powered by Gemini",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ height: "100%", overflow: "hidden" }}>
      <body style={{ height: "100%", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}


import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Nouman | AI Automation Engineer",
  description: "Portfolio of Muhammad Nouman — Computer Science student focused on Generative AI, Agentic AI, RAG and AI automation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

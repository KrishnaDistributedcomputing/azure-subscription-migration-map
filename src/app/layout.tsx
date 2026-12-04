import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./food.css";
import "./training.css";
import "./modern-training.css";

export const metadata: Metadata = {
  title: "SocialDesk | Turn conversations into customers",
  description: "A focused CRM for Instagram and TikTok leads. Manage relationships, track your pipeline, and make every follow-up count.",
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

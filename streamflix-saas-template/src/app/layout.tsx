import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { site } from "@/config/site";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata: Metadata = { title: { default: site.name, template: `%s · ${site.name}` }, description: site.description };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans">
        <TooltipProvider><SiteHeader /><main>{children}</main><SiteFooter /></TooltipProvider>
        <Toaster />
      </body>
    </html>
  );
}

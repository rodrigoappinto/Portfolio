import { Analytics } from "@vercel/analytics/react";
import localFont from "next/font/local";
import "./globals.css";
import type { Metadata } from "next";

const majorMono = localFont({
  src: "../public/fonts/MajorMonoDisplayRegular.woff2",
  variable: "--font-major",
});

export const metadata: Metadata = {
  title: "Pinto Digital Journal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <div className={majorMono.variable}>
          <div className="h-full w-full select-none font-majorMono text-[#776B5D] bg-[#F3EEEA]">
            {children}
            <Analytics />
          </div>
        </div>
      </body>
    </html>
  );
}
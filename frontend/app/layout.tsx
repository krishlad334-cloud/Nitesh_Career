import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nitesh Malviya | Accounting & Finance Professional",
    template: "%s | Nitesh Malviya",
  },
  description:
    "Personal branding and portfolio platform of Nitesh Malviya — Accounting & Finance professional with ~13+ years of experience.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Nitesh Malviya",
    title: "Nitesh Malviya | Accounting & Finance Professional",
    description:
      "Experience Builds Knowledge. Knowledge Builds Better Decisions. Explore career journey, expertise, achievements, and insights.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nitesh Malviya | Accounting & Finance Professional",
    description:
      "Experience Builds Knowledge. Knowledge Builds Better Decisions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#1E293B]">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}

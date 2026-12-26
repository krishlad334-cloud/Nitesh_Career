import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0B192C",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Nitesh Malviya",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Nitesh Malviya",
  },
  title: {
    default: "Nitesh Malviya | Founder of TimePe Accounting Services",
    template: "%s | Nitesh Malviya",
  },
  description:
    "Personal branding and portfolio platform of Nitesh Malviya — Founder of TimePe Accounting Services with 13+ years of experience in accounting & finance.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Nitesh Malviya",
    title: "Nitesh Malviya | Founder of TimePe Accounting Services",
    description:
      "Experience Builds Knowledge. Knowledge Builds Better Decisions. Founder of TimePe Accounting Services — explore career journey, expertise, achievements, and insights.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nitesh Malviya | Founder of TimePe Accounting Services",
    description:
      "Founder of TimePe Accounting Services — Experience Builds Knowledge. Knowledge Builds Better Decisions.",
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
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#1E293B]">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}

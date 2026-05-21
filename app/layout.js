import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata = {
  title: "Napol Technology | نابل تكنولوجي",
  description:
    "متخصصون في بناء تطبيقات الموبايل والمواقع الإلكترونية بمستوى عالمي. Specialists in mobile apps, web platforms, and turning ideas into digital products.",
  icons: {
    icon: "/site-icon.svg",
    shortcut: "/site-icon.svg",
    apple: "/site-icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.variable}>{children}</body>
    </html>
  );
}

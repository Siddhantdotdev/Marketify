import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marketify",
  description: "Generated budgetful marketing campaigns for your business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="bg-sky-50 min-h-screen">
        {children}
        
      </body>
    </html>
  );
}

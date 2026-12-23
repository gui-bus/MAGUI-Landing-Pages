import type { Metadata } from "next";
import { buildDefaultMetadata, getRequestSiteUrl } from "@/lib/seo";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = await getRequestSiteUrl();
  return buildDefaultMetadata(baseUrl);
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="w-full max-w-440 mx-auto">{children}</body>
    </html>
  );
}

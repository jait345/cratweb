import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CratWeb Editor",
  description: "Visual Website Builder",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

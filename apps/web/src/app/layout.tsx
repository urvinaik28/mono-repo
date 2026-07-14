import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MyApp",
  description: "Full-stack monorepo starter",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

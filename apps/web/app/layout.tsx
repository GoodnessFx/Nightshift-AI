import "./globals.css";
export const metadata = {
  title: "NightShift AI",
  description: "24/7 autonomous sales agent for med spas"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

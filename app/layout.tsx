import type { Metadata } from "next";
import { TranslationProvider } from "@/lib/context/TranslationContext";
import Header from "@/app/components/Header";
import Theme from "@/app/theme/Theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arbitrip Hotels",
  description: "Hotel search with LLM-assisted translation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <Theme>
          <TranslationProvider>
            <Header />
            {children}
          </TranslationProvider>
        </Theme>
      </body>
    </html>
  );
}

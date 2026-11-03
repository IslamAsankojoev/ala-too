import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Ala-Too Realty — агентство недвижимости в Бишкеке",
  description:
    "Помогаем купить, продать и сдать квартиры, дома и коммерческую недвижимость в Бишкеке и Чуйской области. Полное юридическое сопровождение сделки.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className="font-sans antialiased bg-ink text-cream">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

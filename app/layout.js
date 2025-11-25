import { Inter } from "next/font/google";
import "./globals.css";
import Snowfall from "./components/Snowfall";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
export const metadata = {
  title: "Abortmas",
  description: "Abortmas — Christmas with a twist. The memecoin movement on Solana.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.className} ${inter.variable}`}>      
      <body
        className={`antialiased bg-neutral-900 text-white`}
      >
        <Snowfall />
        {children}
      </body>
    </html>
  );
}

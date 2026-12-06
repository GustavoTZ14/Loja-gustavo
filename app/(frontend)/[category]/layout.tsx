import { Geist, Geist_Mono } from "next/font/google";
import "../../globals.css";
import Header from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function LayoutAuth({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <main className="min-h-full flex flex-col">
        <Header />
        {children}
      </main>
    </div>
  )
}

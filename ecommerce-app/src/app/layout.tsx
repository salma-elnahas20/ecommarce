import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Public_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/common/navbar";
import Footer from "@/components/common/Footer";
import ProviderComponent from "@/components/providerComponent/provider-component";

const publicSansHeading = Public_Sans({subsets:['latin'],variable:'--font-heading'});

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FreshCart",
  description: "FreshCart - Your One-Stop Shop for Fresh Products",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable, publicSansHeading.variable)}
    >
      <body className="min-h-full flex flex-col">
        <ProviderComponent>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ProviderComponent>
      </body>
    </html>
  );
}

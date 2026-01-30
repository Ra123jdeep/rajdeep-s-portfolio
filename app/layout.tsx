import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "Rajdeep Saxena | AI Engineer",
    description: "Portfolio of Rajdeep Saxena, AI-ML Engineer specializing in Computer Vision and NLP.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.variable} ${outfit.variable} font-sans bg-[#030014] text-white antialiased`}>
                {children}
            </body>
        </html>
    );
}

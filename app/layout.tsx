import type { Metadata } from "next";
import { Archivo_Black, Roboto, Space_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const archivoBlack = Archivo_Black({
    subsets: ["latin", "latin-ext"],
    weight: ["400"],
    display: "swap",
    variable: "--font-archivo-black",
});

const roboto = Roboto({
    subsets: ["latin", "latin-ext"],
    weight: ["400", "500", "700"],
    display: "swap",
    variable: "--font-roboto",
});

const spaceMono = Space_Mono({
    subsets: ["latin", "latin-ext"],
    weight: ["400", "700"],
    display: "swap",
    variable: "--font-space-mono",
});

export const metadata: Metadata = {
    title: "RETROARCHIVE — The Golden Age of Gaming",
    description:
        "A living archive of the games, consoles and unforgettable adventures that shaped generations.",
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html
            lang="en"
            className={`${archivoBlack.variable} ${roboto.variable} ${spaceMono.variable}`}
        >
            <body>
                <LanguageProvider>{children}</LanguageProvider>
            </body>
        </html>
    );
}

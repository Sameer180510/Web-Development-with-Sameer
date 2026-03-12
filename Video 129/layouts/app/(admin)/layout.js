import { Geist, Geist_Mono } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "Admin: Facebook - Connect with friends and the world around you",
    description: "Admin: Facebook - Stay connected with friends, family, and people who share your interests. Share updates, photos, and videos, join groups, and keep up with the latest news in your feed."
};


export default function RootLayout({ children }) {
    return (
        <>
        <span>Admin Navbar</span>
            {children}
        </>
    );
}

import "./globals.css";
import React from "react";
export const metadata = {
  title: "Galactic AI Hub",
  description: "Experience futuristic AI, cyber tech, and interactive glowing innovations in a galaxy-themed hub.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-gray-100 relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

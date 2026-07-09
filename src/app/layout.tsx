import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css'; // <-- 1. IMPORTAR ESTILOS DE NOTIFICACIONES
import "./globals.css";
import { ColorSchemeScript, MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications"; // <-- 2. IMPORTAR COMPONENTE DE NOTIFICACIONES
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevCommerce - Panel de Productos",
  description: "Aprende Next.js y NestJS de forma práctica",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="dark" />
      </head>
      <body>
        <MantineProvider defaultColorScheme="dark">
          {/* 3. AGREGAR CONTENEDOR DE NOTIFICACIONES */}
          <Notifications position="top-right" zIndex={1000} />
          
          <Navbar />
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
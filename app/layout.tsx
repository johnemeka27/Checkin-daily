import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Wellbeing App",
  description: "Track your daily mood and stay balanced",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F7F8FC] antialiased text-gray-900 overflow-x-hidden">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}

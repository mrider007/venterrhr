import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { AppToaster } from "@/components/toaster-provider";
import { ReduxProvider } from "@/components/ReduxProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Venterr Happiness Index | HR Analytics Dashboard",
  description: "Anonymous, aggregated insights from listening sessions, Wall posts, and community activity to monitor organizational health.",
  keywords: ["HR Analytics", "Employee Happiness", "Workplace Well-being", "Dashboard", "Venterr"],
  icons: {
    icon: "/logo/icon/logo.png",
    shortcut: "/logo/icon/logo.png",
    apple: "/logo/icon/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/logo/icon/logo.png" type="image/png" sizes="any" />
        <link rel="shortcut icon" href="/logo/icon/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo/icon/logo.png" />
      </head>
      <body className="h-full font-sans" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ReduxProvider>
            <div className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
              {children}
            </div>
            <AppToaster />
          </ReduxProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

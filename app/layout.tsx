import "./globals.css";
import Navbar from "@/components/Navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* 
        pt-14 = top padding to push content below fixed navbar
        (adjust to pt-16 if you increase navbar height later)
      */}
      <body className="pt-14">
        {/* NAVBAR ON EVERY PAGE */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main>{children}</main>
      </body>
    </html>
  );
}

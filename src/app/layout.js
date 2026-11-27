import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ScholarShield – Scholarship Verification Portal",
  description:
    "Find, explore, and verify scholarships before you apply. ScholarShield helps students stay safe from scholarship scams.",
};

// Shared root layout: wraps every page with Navbar and Footer
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

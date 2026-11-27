import Link from "next/link";
import { Home, Search } from "lucide-react";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center px-4">
        <div className="text-8xl font-bold text-blue-950 mb-4">404</div>

        <div className="flex justify-center mb-6">
          <Logo size={64} />
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-3">Page Not Found</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">
          Oops! The page you are looking for does not exist. It may have been moved or deleted.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-blue-950 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-900 transition-colors"
          >
            <Home size={18} />
            Go Home
          </Link>
          <Link
            href="/scholarships"
            className="inline-flex items-center gap-2 border-2 border-blue-950 text-blue-950 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
          >
            <Search size={18} />
            Browse Scholarships
          </Link>
        </div>
      </div>
    </div>
  );
}

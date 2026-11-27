import Link from "next/link";
import { Mail, ExternalLink } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#172554] text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo size={40} />
              <div>
                <p className="font-bold text-lg leading-tight">
                  Scholar<span className="text-emerald-400">Shield</span>
                </p>
                <p className="text-blue-300 text-[10px] font-medium tracking-widest uppercase">
                  Verification Portal
                </p>
              </div>
            </div>
            <p className="text-blue-300 text-sm leading-relaxed">
              A free educational tool to help Indian students find and verify
              scholarships. Always research independently before applying.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-xs uppercase tracking-widest text-blue-400">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/",             label: "Home"                },
                { href: "/scholarships", label: "Browse Scholarships" },
                { href: "/verify",       label: "Verify a Scholarship"},
                { href: "/saved",        label: "Saved Scholarships"  },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-300 hover:text-emerald-400 text-sm font-medium transition-colors"
                  >
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-xs uppercase tracking-widest text-blue-400">
              Safety Notice
            </h3>
            <p className="text-blue-300 text-sm leading-relaxed mb-4">
              ScholarShield is a college academic project for educational purposes only.
              Verification results are based on simple rule-based checks, not official validation.
            </p>
            <a
              href="https://scholarships.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors"
            >
              <ExternalLink size={13} />
              Official NSP Portal
            </a>
            <div className="flex items-center gap-2 text-blue-300 text-sm mt-2">
              <Mail size={13} />
              <span>demo@scholarshield.edu</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-blue-400 text-xs font-medium">
            © 2026 ScholarShield · Academic Project · Demo Data Only
          </p>
          <p className="text-blue-400 text-xs font-medium">
            Built with Next.js · React.js · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

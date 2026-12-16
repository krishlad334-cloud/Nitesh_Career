import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 sm:px-6 py-16 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-lg w-full text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#0B192C] text-[#C9A45C] border border-[#C9A45C]/40 flex items-center justify-center font-editorial font-bold text-xl mx-auto mb-5">
          N
        </div>
        <p className="text-xs font-manrope uppercase tracking-[0.25em] text-[#9F7A34] font-semibold mb-3">
          404 — Page Not Found
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B192C] mb-4">
          This Page Could Not Be Located
        </h1>
        <p className="text-sm sm:text-base text-[#64748B] mb-8 leading-relaxed">
          The page or article you requested may have been moved, renamed, or is not currently published.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Homepage
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium text-[#0B192C] hover:border-[#B8924A] transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

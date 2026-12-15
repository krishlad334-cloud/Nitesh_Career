import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-6 py-24 bg-[#FAF9F6]">
      <div className="max-w-lg text-center">
        <p className="text-xs font-manrope uppercase tracking-[0.25em] text-[#B8924A] font-semibold mb-3">
          404 — Page Not Found
        </p>
        <h1 className="font-editorial text-4xl md:text-5xl font-bold text-[#0B192C] mb-4">
          This Page Could Not Be Located
        </h1>
        <p className="text-[#64748B] mb-8 leading-relaxed">
          The page or article you requested may have been moved, renamed, or is not currently published.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B192C] text-white text-sm font-medium hover:bg-[#102542] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20 bg-[#F8FAFC]">
      <div className="max-w-md w-full bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center shadow-sm">
        <div className="w-12 h-12 rounded-full bg-amber-50 text-[#B8924A] flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="font-editorial text-2xl font-bold text-[#0B192C] mb-2">
          Something went wrong
        </h2>
        <p className="text-sm text-[#64748B] mb-6">
          {error.message || "We encountered an unexpected issue loading this view."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-medium hover:bg-[#102542] transition"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 rounded-lg border border-[#E2E8F0] text-sm font-medium text-[#1E293B] hover:bg-[#F8FAFC] transition"
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}

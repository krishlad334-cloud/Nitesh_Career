import React from "react";

export default function PublicLoading() {
  return (
    <div className="py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-8 animate-pulse">
        <div className="space-y-3 max-w-2xl">
          <div className="h-3.5 w-32 rounded-full bg-[#E2E8F0]" />
          <div className="h-9 w-3/4 rounded-xl bg-[#E2E8F0]" />
          <div className="h-4 w-full rounded-lg bg-[#E2E8F0]/80" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-48 rounded-2xl bg-white border border-[#E2E8F0]" />
          <div className="h-48 rounded-2xl bg-white border border-[#E2E8F0]" />
          <div className="h-48 rounded-2xl bg-white border border-[#E2E8F0]" />
        </div>
      </div>
    </div>
  );
}

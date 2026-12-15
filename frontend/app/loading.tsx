export default function GlobalLoading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-24">
      <div className="w-10 h-10 rounded-full border-2 border-[#E7E4DC] border-t-[#0B192C] animate-spin" />
      <p className="mt-4 text-sm font-manrope tracking-wide text-[#64748B]">
        Loading portfolio content...
      </p>
    </div>
  );
}

export default function GlobalLoading() {
  return (
    <div className="min-h-[75vh] bg-[#F8FAFC]">
      <div className="bg-[#0B192C] pt-28 pb-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="h-6 w-56 rounded-full bg-white/10 animate-pulse" />
            <div className="h-12 w-full max-w-xl rounded-xl bg-white/10 animate-pulse" />
            <div className="h-12 w-3/4 max-w-md rounded-xl bg-white/10 animate-pulse" />
            <div className="h-5 w-2/3 rounded-lg bg-white/10 animate-pulse" />
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md h-80 rounded-2xl bg-white/10 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="h-44 rounded-2xl bg-white border border-[#E2E8F0] animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

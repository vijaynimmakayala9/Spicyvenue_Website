export default function Loading() {
  return (
    <div
      role="status"
      className="mx-auto min-h-[55vh] max-w-6xl animate-pulse px-5 py-14"
    >
      <div className="h-8 w-44 rounded-full bg-[#FFF0DD]" />
      <div className="mt-6 h-16 w-2/3 rounded-xl bg-[#FDE8E5]" />
      <div className="mt-5 h-5 w-full max-w-lg rounded bg-[#EAF5E8]" />
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="aspect-square rounded-2xl bg-[#FFF8EF]" />
        ))}
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
}

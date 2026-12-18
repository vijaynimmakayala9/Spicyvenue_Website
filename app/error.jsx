"use client";
export default function ErrorPage({ reset }) {
  return (
    <div className="mx-auto max-w-lg px-5 py-24 text-center">
      <h1 className="text-3xl font-bold text-[#C92127]">
        Something went wrong.
      </h1>
      <p className="mt-4 text-[#786B60]">Please try loading this page again.</p>
      <button
        onClick={() => reset()}
        className="mt-6 rounded-full bg-[#C92127] px-6 py-3 font-bold text-white"
      >
        Try again
      </button>
    </div>
  );
}

"use client";

export default function error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4">
      <h2 className="text-2xl font-bold text-shadow-purple-400 text-violet-300 capitalize">
       an error occurred while  loading
      </h2>

      <p className="text-gray-600 capitalize">{error.message}</p>

      <button
        onClick={() => reset()}
        className="px-4 py-2 capitalize bg-purple-400 text-white rounded-lg"
      >
        try again
      </button>
    </div>
  );
}

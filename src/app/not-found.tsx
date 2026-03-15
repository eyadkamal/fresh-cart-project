import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center 
    bg-gradient-to-br from-[#4b0082] via-[#6a0dad] to-[#c084fc] 
    text-white text-center px-4">

      <h1 className="text-[120px] md:text-[160px] font-extrabold tracking-widest">
        404
      </h1>

      <h2 className="text-2xl md:text-3xl font-semibold -mt-6">
        This Page Not Found
      </h2>

      <p className="mt-4 text-white/80 max-w-md">
        YOU MUST RETURN TO THE HOMEPAGE
      </p>

      <Link
        href="/"
        className="mt-8 px-8 py-3 bg-white text-purple-800 font-semibold rounded-full 
        hover:scale-105 hover:bg-purple-400 hover:text-white transition duration-300"
      >
        HOME
      </Link>

    </div>
  );
}
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 px-4">
      <div className="text-center max-w-lg">
        <h1 className="text-8xl sm:text-9xl font-extrabold text-indigo-600 drop-shadow-sm">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-3 leading-relaxed">
          Oops! The page you are looking for doesn't exist or may have been
          moved.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all duration-300"
        >
          <span>←</span>
          Return Home
        </Link>
      </div>
    </div>
  );
}

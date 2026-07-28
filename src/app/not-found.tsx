import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none bg-background text-foreground transition-colors duration-300">
      {/* 404 Visual Indicator */}
      <div className="relative mb-6">
        <h1 className="text-8xl sm:text-9xl font-black tracking-widest text-brand-purple/15">
          404
        </h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl sm:text-5xl animate-bounce">🔍</span>
        </div>
      </div>

      {/* Message and Description */}
      <h2 className="text-xl sm:text-2xl font-black tracking-tight mb-2">
        Sentiment Lost in Space
      </h2>
      <p className="text-xs sm:text-sm text-gray-text max-w-sm leading-relaxed mb-8">
        The page you are trying to analyze doesn't exist, was deleted, or has been moved to another coordinate.
      </p>

      {/* Nav back button */}
      <Link
        href="/"
        className="px-6 py-3 bg-brand-purple hover:bg-brand-purple-light text-white text-xs font-black rounded-2xl shadow-lg shadow-brand-purple/20 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer uppercase tracking-wider"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}

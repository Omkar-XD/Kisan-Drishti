export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        {/* Leaf icon */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8 text-leaf-green"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
        {/* Sun overlay */}
        <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-golden-yellow opacity-80" />
        {/* Chat bubble */}
        <div className="absolute -bottom-1 -right-2 h-2 w-2 rounded-full bg-crop-green" />
      </div>
      <span className="text-xl font-bold text-leaf-green">Kisan Drishti</span>
    </div>
  )
}

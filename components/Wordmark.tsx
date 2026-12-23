/** The name with the K monogram standing in for its first letter. Stroke weight matches Inter Bold. */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="sr-only">Kufre Udoh</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        <svg
          viewBox="23 3 62 90"
          className="h-[1em] w-auto translate-y-[0.09em] text-accent-bright"
        >
          <path
            d="M32,12 L32,56"
            stroke="currentColor"
            strokeWidth="18"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="32" cy="82" r="9" fill="currentColor" />
          <path
            d="M76,12 L32,40 L76,84"
            stroke="currentColor"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        <span className="-ml-[0.05em]">ufre Udoh</span>
      </span>
    </span>
  );
}

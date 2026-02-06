export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2l-8 4.5v9l8 4.5 8-4.5v-9L12 2z" />
      <path d="M12 22V12" />
      <path d="M20 15.5l-8-4.5" />
      <path d="M4 15.5l8-4.5" />
      <path d="M4 6.5l8 4.5 8-4.5" />
    </svg>
  );
}

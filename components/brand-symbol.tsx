import { useId } from "react";

export function BrandSymbol({ className = "" }: { className?: string }) {
  const gradientId = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M50 8 65 28 91 37 73 56 70 83 50 70 27 84 28 58 8 39 35 29 50 8Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M50 8 50 37M91 37 63 49M70 83 56 61M27 84 39 57M8 39 37 48" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity=".8" />
      <path d="M50 29 69 49 50 70 31 49 50 29Z" fill={`url(#${gradientId})`} stroke="#ffd0d2" strokeOpacity=".8" strokeWidth="1.4" />
      <circle cx="50" cy="49" r="7" fill="#fff" />
      <circle cx="50" cy="8" r="4" fill="#ff6871" />
      <circle cx="91" cy="37" r="4" fill="#ff6871" />
      <circle cx="70" cy="83" r="4" fill="#ff6871" />
      <circle cx="27" cy="84" r="4" fill="#ff6871" />
      <circle cx="8" cy="39" r="4" fill="#ff6871" />
      <defs><linearGradient id={gradientId} x1="31" y1="29" x2="69" y2="70" gradientUnits="userSpaceOnUse"><stop stopColor="#ff5964"/><stop offset="1" stopColor="#710008"/></linearGradient></defs>
    </svg>
  );
}

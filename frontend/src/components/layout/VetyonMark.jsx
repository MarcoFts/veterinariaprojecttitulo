export default function VetyonMark({ inverted = false, size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        width="28"
        height="28"
        rx="8"
        fill={inverted ? "#F6FBFC" : "#0E7490"}
      />
      <path
        d="M14 7.5V20.5M7.5 14H20.5"
        stroke={inverted ? "#0E7490" : "#FFFFFF"}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

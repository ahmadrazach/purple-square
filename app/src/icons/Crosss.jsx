export default function Cross({ className, color = "#02071A" }) {
  return (
    <svg
      width="25"
      height="24"
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g opacity="0.8">
        <path
          d="M6 5L19.9999 18.9999"
          stroke={color}
          stroke-width="2"
          strokeLinecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M6.00012 18.9999L20 5"
          stroke={color}
          stroke-width="2"
          strokeLinecap="round"
          stroke-linejoin="round"
        />
      </g>
    </svg>
  );
}

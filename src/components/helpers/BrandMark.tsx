interface Props {
  className?: string;
}

export default function BrandMark({ className }: Props) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Vertical spine */}
      <path d="M12 2 L12 30" />
      {/* Upper horns */}
      <path d="M12 8 L6 3 M12 8 L18 3" />
      {/* Diamond body */}
      <path d="M12 8 L5 16 L12 24 L19 16 Z" />
      {/* Lower point */}
      <path d="M12 24 L12 30" />
    </svg>
  );
}

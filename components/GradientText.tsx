export function GradientText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`bg-purple-600 bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}
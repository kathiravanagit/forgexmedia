type CountUpProps = {
  value: number;
  suffix?: string;
  className?: string;
  duration?: number;
};

function format(value: number) {
  return value >= 1000 ? value.toLocaleString("en-US") : String(value);
}

export function CountUp({
  value,
  suffix = "",
  className,
}: CountUpProps) {
  return (
    <span className={className} role="img" aria-label={`${format(value)}${suffix}`}>
      {format(value)}{suffix}
    </span>
  );
}

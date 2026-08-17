interface PassportStampProps {
  label: string;
  sub?: string;
  color?: "coral" | "teal" | "gold" | "ink";
  rotate?: number;
  size?: "sm" | "md" | "lg";
}

const colorMap = {
  coral: "text-coral border-coral",
  teal: "text-teal border-teal",
  gold: "text-gold border-gold",
  ink: "text-ink border-ink",
};

const sizeMap = {
  sm: "h-16 w-16 text-[8px]",
  md: "h-24 w-24 text-[10px]",
  lg: "h-32 w-32 text-xs",
};

export default function PassportStamp({
  label,
  sub,
  color = "coral",
  rotate = -8,
  size = "md",
}: PassportStampProps) {
  return (
    <div
      className={`relative flex ${sizeMap[size]} flex-shrink-0 select-none flex-col items-center justify-center rounded-full border-2 border-dashed ${colorMap[color]} font-mono font-semibold uppercase tracking-wide`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div
        className={`absolute inset-1 rounded-full border ${colorMap[color]} opacity-60`}
      />
      <span className="leading-tight text-center px-1">{label}</span>
      {sub && <span className="mt-0.5 opacity-70">{sub}</span>}
    </div>
  );
}

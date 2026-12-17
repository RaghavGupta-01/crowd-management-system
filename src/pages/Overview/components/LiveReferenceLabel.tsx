export function LiveReferenceLabel({
  viewBox,
}: {
  viewBox?: { x?: number; y?: number };
}) {
  const x = viewBox?.x ?? 0;
  const y = viewBox?.y ?? 0;

  return (
    <g transform={`translate(${x}, ${y - 24})`}>
      <rect x={-10} y={0} width={20} height={36} rx={4} fill="#b91c1c" />
      <text
        x={0}
        y={18}
        fill="#ffffff"
        fontSize={9}
        fontWeight={600}
        textAnchor="middle"
        dominantBaseline="central"
        transform="rotate(-90 0 18)"
      >
        LIVE
      </text>
    </g>
  );
}

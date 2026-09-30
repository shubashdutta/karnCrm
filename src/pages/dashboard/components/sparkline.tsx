import { buildSmoothPath, scale } from "../utils";

const Sparkline = ({
  data,
  width = 260,
  height = 90,
}: {
  data: number[];
  width?: number;
  height?: number;
}) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const padY = 8;

  const points = data.map((value, index) => ({
    x: scale(index, 0, data.length - 1, 0, width),
    y: scale(value, min, max, height - padY, padY),
  }));

  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full overflow-visible"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="sparkline-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.35" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#sparkline-fill)" stroke="none" />
      <path
        d={linePath}
        fill="none"
        stroke="white"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </svg>
  );
};

export default Sparkline;

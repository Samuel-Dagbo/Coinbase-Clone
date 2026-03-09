/**
 * Sparkline component - Mini chart for crypto price trends
 * Displays a small line chart showing 7-day price movement
 */
function Sparkline({ data, isPositive }) {
  if (!data || data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  
  // Create SVG path
  const width = 80;
  const height = 30;
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((value - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  const color = isPositive ? '#0A8543' : '#DC2626';

  return (
    <svg 
      width={width} 
      height={height} 
      className="transform scale-110"
      viewBox={`0 0 ${width} ${height}`}
    >
      {/* Gradient fill */}
      <defs>
        <linearGradient id={`gradient-${isPositive ? 'up' : 'down'}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Area under the line */}
      <polygon
        points={`0,${height} ${points} ${width},${height}`}
        fill={`url(#gradient-${isPositive ? 'up' : 'down'})`}
      />
      
      {/* Line */}
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default Sparkline;


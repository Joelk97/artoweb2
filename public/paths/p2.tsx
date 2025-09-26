import React from "react";

interface PathProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

const Path2: React.FC<PathProps> = ({ startX, startY, endX, endY }) => {
  const originalWidth = 214;
  const originalHeight = 132;
  const dx = endX - startX;
  const dy = endY - startY;
  const scaleX = dx / originalWidth;
  const scaleY = dy / originalHeight;

  return (
    <g
      transform={`translate(${startX}, ${startY}) scale(${scaleX}, ${scaleY})`}
    >
      <path
        d="M0.829102 27.5463C17.4937 28.2381 34.1745 28.9307 46.1404 31.5058C58.1063 34.0808 65.5143 38.6169 73.8774 50.6161C82.2406 62.6153 92.5673 83.8126 92.5564 100.869C92.5456 117.925 82.6956 130.385 70.0227 130.146C57.3498 129.906 43.0955 117.571 44.3894 102.076C45.6832 86.5809 61.2824 72.6404 75.3365 64.6286C89.3906 56.6168 98.2791 57.1921 107.761 54.7188C117.244 52.2455 126.137 46.9759 135.515 35.7629C144.892 24.5499 154.528 7.49979 164.101 3.18932C173.674 -1.12119 183.336 7.30666 191.444 13.4426C199.552 19.5785 206.292 23.5674 213.016 27.5463"
        stroke="#FEAC76"
        strokeWidth="3.04568"
        fill="none"
        strokeDasharray="12.18 3.05"
        strokeLinecap="round"
      />
    </g>
  );
};

export default Path2;

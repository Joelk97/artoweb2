import React from "react";

interface PathProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

const Path1: React.FC<PathProps> = ({ startX, startY, endX, endY }) => {
  const originalWidth = 240;
  const originalHeight = 54;
  const dx = endX - startX;
  const dy = endY - startY;
  const scaleX = dx / originalWidth;
  const scaleY = dy / originalHeight;

  return (
    <g
      transform={`translate(${startX}, ${startY}) scale(${scaleX}, ${scaleY})`}
    >
      <path
        d="M1.32129 23.9071C10.7768 16.4631 20.3129 8.95561 28.8199 5.21772C37.327 1.47986 44.8453 1.47986 52.1432 4.6561C59.4411 7.8323 66.9597 14.5806 73.9885 20.2738C81.0173 25.9671 88.8779 31.7186 95.9742 36.3951C103.071 41.0717 109.809 44.9696 116.898 47.4781C123.987 49.9866 131.502 51.1216 138.209 51.6779C144.917 52.2343 150.965 52.2343 158.534 50.6877C166.102 49.1411 175.217 46.0389 188.913 40.7168C202.61 35.3947 219.832 28.2915 238.491 20.596"
        stroke="#FEAC76"
        strokeWidth="3.04568"
        fill="none"
        strokeDasharray="12.18 3.05"
        strokeLinecap="round"
      />
    </g>
  );
};

export default Path1;

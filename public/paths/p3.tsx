import React from "react";

interface PathProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

const Path3: React.FC<PathProps> = ({ startX, startY, endX, endY }) => {
  const originalWidth = 234;
  const originalHeight = 104;
  const dx = endX - startX;
  const dy = endY - startY;
  const scaleX = dx / originalWidth;
  const scaleY = dy / originalHeight;

  return (
    <g
      transform={`translate(${startX}, ${startY}) scale(${scaleX}, ${scaleY})`}
    >
      <path
        d="M0.240234 9.15652C9.16808 9.60646 18.8136 10.0925 28.4502 14.9961C38.0867 19.8996 49.5306 29.7947 56.822 39.0493C64.1134 48.3039 67.8427 57.57 72.268 65.9963C76.6932 74.4225 82.597 83.2484 89.4322 89.257C96.2675 95.2656 105.054 99.6342 114.248 101.295C123.442 102.956 133.803 102.076 142.325 98.6647C150.848 95.2533 158.825 88.6298 164.955 80.0445C171.086 71.4593 176.08 60.2953 180.712 50.296C185.343 40.2966 189.786 31.1016 198.413 23.41C207.04 15.7184 220.145 8.92346 233.25 2.12842"
        stroke="#FEAC76"
        strokeWidth="3.04568"
        fill="none"
        strokeDasharray="12.18 3.05"
        strokeLinecap="round"
      />
    </g>
  );
};

export default Path3;

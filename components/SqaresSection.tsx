import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import s1 from "../public/square1/11.svg";
import s2 from "../public/square1/12.svg";
import s3 from "../public/square1/13.svg";
import s4 from "../public/square1/14.svg";
import s5 from "../public/square1/15.svg";
import s6 from "../public/square1/16.svg";
import { getSquares, translations } from "./sections";
import arrowRight from "../public/arrow-right.svg";
import arrowDown from "../public/arrow-down.svg";

interface CirclePosition {
  x: number;
  y: number;
}
interface DottedPathPageProps {
  headerHeight: number;
  lang: string;
}

const DottedPathPage: React.FC<DottedPathPageProps> = ({
                                                         headerHeight,
                                                         lang,
                                                       }) => {
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [circlePositions, setCirclePositions] = useState<CirclePosition[]>([]);
  const [windowWidth, setWindowWidth] = useState(0);
  const [randomBooleans] = useState<boolean[]>(() => {
    const length = 10; // Define the length of the boolean array
    return Array.from({ length }, () => Math.random() < 0.5);
  });
  console.log("circlePositions", circlePositions);
  useEffect(() => {
    const updateCirclePositions = () => {
      const scrollOffset = window.scrollY || window.pageYOffset;
      setWindowWidth(window?.innerWidth || 0); // Get window width
      const positions = circleRefs.current.map((circle) => {
        if (circle) {
          const rect = circle.getBoundingClientRect();
          return {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2 - headerHeight + scrollOffset, // Apply negative y offset and add scroll offset
          };
        }
        return { x: 0, y: -headerHeight + scrollOffset }; // Apply negative y offset and add scroll offset
      });
      setCirclePositions(positions);
    };

    updateCirclePositions();
    window.addEventListener("resize", updateCirclePositions);
    window.addEventListener("scroll", updateCirclePositions); // Add scroll event listener
    return () => {
      window.removeEventListener("resize", updateCirclePositions);
      window.removeEventListener("scroll", updateCirclePositions); // Remove scroll event listener
    };
  }, [headerHeight]);

  const renderPaths = (
      circlePositions: CirclePosition[],
      actualIndex: number
  ) => {
    console.log("circlePositions2", circlePositions);

    return circlePositions.map((pos, index) => {
      const start = circlePositions[index];
      const end = circlePositions[index + 1];
      let pathData = "";

      if (index === 0) {
        // For the first element, continue the path on the left side with some curves
        const xDistance = 2000;
        const wavelength = xDistance / 5;
        const amplitude = 150;
        const midline = start.y - 25;
        pathData =
            `M ${start.x - xDistance},${start.y - 50} ` +
            `C${start.x - 4.7 * wavelength},${start.y - 50 - amplitude * 0.2} ` +
            `${start.x - 4.3 * wavelength},${midline - amplitude * 0.5} ` +
            `${start.x - 4 * wavelength},${midline - amplitude} ` +
            `C${start.x - 3.7 * wavelength},${midline - amplitude * 1.2} ` +
            `${start.x - 3.3 * wavelength},${midline + amplitude * 0.5} ` +
            `${start.x - 3 * wavelength},${midline + amplitude} ` +
            `C${start.x - 2.7 * wavelength},${midline + amplitude * 1.2} ` +
            `${start.x - 2.3 * wavelength},${midline - amplitude * 0.5} ` +
            `${start.x - 2 * wavelength},${midline - amplitude} ` +
            `C${start.x - 1.7 * wavelength},${midline - amplitude * 1.2} ` +
            `${start.x - 1.3 * wavelength},${midline + amplitude * 0.5} ` +
            `${start.x - wavelength},${midline + amplitude} ` +
            `C${start.x - 0.7 * wavelength},${midline + amplitude * 1.2} ` +
            `${start.x - 0.3 * wavelength},${start.y + amplitude * 0.5} ` +
            `${start.x},${start.y} `;
        if (end) {
          const useOriginalPath = randomBooleans[actualIndex]; // Randomly decide which path to use
          if (useOriginalPath) {
            pathData += `M${start.x},${start.y} C${start.x + 50},${
                start.y + 50
            } ${end.x - 50},${end.y - 50} ${end.x},${end.y}`; // Add line to the next circle if there is an end
          } else {
            pathData += generateLoopPath(start.x, start.y, end.x); // Use generateLoopPath if random choice is false
          }
        }
      } else if (index === circlePositions.length - 1) {
        // For the last element, continue the path on the right side with some curves
        const xDistance = 2000;
        const wavelength = xDistance / 5;
        const amplitude = 150;
        const midline = start.y - 25;
        pathData =
            `M ${start.x},${start.y} ` +
            `C${start.x + 0.3 * wavelength},${start.y + amplitude * 0.5} ` +
            `${start.x + 0.7 * wavelength},${midline + amplitude * 1.2} ` +
            `${start.x + wavelength},${midline + amplitude} ` +
            `C${start.x + 1.3 * wavelength},${midline + amplitude * 0.5} ` +
            `${start.x + 1.7 * wavelength},${midline - amplitude * 1.2} ` +
            `${start.x + 2 * wavelength},${midline - amplitude} ` +
            `C${start.x + 2.3 * wavelength},${midline - amplitude * 0.5} ` +
            `${start.x + 2.7 * wavelength},${midline + amplitude * 1.2} ` +
            `${start.x + 3 * wavelength},${midline + amplitude} ` +
            `C${start.x + 3.3 * wavelength},${midline + amplitude * 0.5} ` +
            `${start.x + 3.7 * wavelength},${midline - amplitude * 1.2} ` +
            `${start.x + 4 * wavelength},${midline - amplitude} ` +
            `C${start.x + 4.3 * wavelength},${midline - amplitude * 0.5} ` +
            `${start.x + 4.7 * wavelength},${start.y - 50 - amplitude * 0.2} ` +
            `${start.x + xDistance},${start.y - 50}`;
      } else {
        const useOriginalPath = randomBooleans[actualIndex]; // Randomly decide which path to use
        if (useOriginalPath) {
          pathData = `M${start.x},${start.y} C${start.x + 50},${start.y + 50} ${
              end.x - 50
          },${end.y - 50} ${end.x},${end.y}`; // Add line to the next circle if there is an end
        } else {
          pathData = !randomBooleans[actualIndex]
              ? generateLoopPath(start.x, start.y, end.x)
              : generatePathHill(start.x, start.y, end.x); // Use generateLoopPath if random choice is false
        }
      }

      return (
          <path
              key={index + JSON.stringify(circlePositions)}
              d={pathData}
              stroke="#none"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
          >
            <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="-20"
                dur="0.8s"
                repeatCount="indefinite"
            />
          </path>
      );
    });
  };

  // Sample square data (replace with your actual data)

  return (
      <div className="relative p-4 text-[#002B22] overflow-hidden">
        {/* Squares with circles */}
        {/*  <Image
        src={lines}
        alt="Header Lines for Phone"
        layout="responsive"
        width={0}
        height={0}
        sizes="120vw"
        className="w-[130%] h-auto absolute top-0 left-[0]"
      /> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-[10px] md:px-[40px] justify-center items-center max-w-[1200px] mx-auto my-20">
          {/* SVG overlay for dotted paths */}
          {circlePositions.length > 0 && (
              <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
                {circlePositions.reduce<React.ReactNode[]>((acc, _, index) => {
                  if (index % 3 === 0) {
                    acc.push(
                        ...renderPaths(circlePositions.slice(index, index + 3), index)
                    );
                  }
                  return acc;
                }, [])}
              </svg>
          )}

          <div
              key={"initialSqare"}
              className={`w-[300px] h-[300px]  flex flex-col items-center justify-start pt-[20px] relative bg-[#002B22] rounded-[40px] shadow-lg justify-self-center m-8 transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl`}
              style={{ boxShadow: "5px 5px 10px rgba(0, 0, 0, 0.3)" }}
          >
            <div className="flex flex-row items-center justify-between w-full text-[#DAED94] mb-[20px] px-[20px]">
              {(() => {
                const discover: Record<string, { top: string; bottom: string }> = {
                  en: { top: "discover our", bottom: "services" },
                  it: { top: "scopri i nostri", bottom: "servizi" },
                  de: { top: "entdecken Sie", bottom: "unsere Dienstleistungen" },
                  fr: { top: "découvrez nos", bottom: "services" },
                };
                const t = discover[lang] ?? discover.en;
                return (
                    <p className="text-lg leading-tight">
                      <span className="italic">{t.top}</span> <br />
                      <span className="text-4xl" style={{ lineHeight: 0.8 }}>
                    {t.bottom}
                  </span>
                    </p>
                );
              })()}
              <div>
                <Image
                    ref={(el) => {
                      circleRefs.current[0] = el;
                    }}
                    src={windowWidth > 640 ? arrowRight : arrowDown}
                    alt="arrow-down"
                    width={64}
                    height={64}
                    className=""
                />
              </div>
            </div>
            <div className="flex flex-col items-center gap-[20px]">
              <div className="flex flex-row items-center gap-[20px]">
                <Image src={s1} alt="s1" width={60} height={60} />
                <Image src={s2} alt="s2" width={60} height={60} />
                <Image src={s3} alt="s3" width={60} height={60} />
              </div>{" "}
              <div className="flex flex-row items-center gap-[20px]">
                <Image src={s4} alt="s4" width={60} height={60} />
                <Image src={s5} alt="s5" width={60} height={60} />
                <Image src={s6} alt="s6" width={60} height={60} />
              </div>
            </div>
          </div>
          {getSquares(lang as keyof typeof translations).map((square, index) => (
              <div
                  key={square.id + 1}
                  className={`w-[300px] h-[300px]  bg-[#DEE3DB] flex flex-col items-center justify-start pt-[20px] relative rounded-[40px] shadow-lg justify-self-center m-8 transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl`}
                  style={{ boxShadow: "5px 5px 10px rgba(0, 0, 0, 0.3)" }}
              >
                <div className="flex flex-row items-end mb-[5px] justify-between w-full text-[#DAED94] px-[20px]">
                  <Image
                      ref={(el) => {
                        circleRefs.current[index + 1] = el;
                      }}
                      src={square.icon}
                      alt={square.title}
                      className="z-20"
                  />
                  <span className="text-[#FE8E44] text-2xl">{square.id}</span>
                </div>
                <div className="flex flex-col items-start px-[20px] pb-[20px]">
                  <h1 className="text-2xl font-bold">{square.title}</h1>
                  <p className="text-base">{square.text}</p>
                </div>
              </div>
          ))}
        </div>
      </div>
  );
};

export default DottedPathPage;

function generateLoopPath(startX: number, startY: number, endX: number) {
  // Original path's x-range
  const origXMin = 0.829102;
  const origXMax = 213.016;
  const xRange = origXMax - origXMin; // 212.187

  // New x-range
  const newXRange = endX - startX;

  // Original y-reference (start/end y)
  const refY = 27.5463;

  // Original path points (x, y coordinates for each command)
  const points = [
    { x: 0.829102, y: 27.5463 }, // M
    { x: 17.4937, y: 28.2381 },
    { x: 34.1745, y: 28.9307 },
    { x: 46.1404, y: 31.5058 }, // C1
    { x: 58.1063, y: 34.0808 },
    { x: 65.5143, y: 38.6169 },
    { x: 73.8774, y: 50.6161 }, // C2
    { x: 82.2406, y: 62.6153 },
    { x: 92.5673, y: 83.8126 },
    { x: 92.5564, y: 100.869 }, // C3
    { x: 92.5456, y: 117.925 },
    { x: 82.6956, y: 130.385 },
    { x: 70.0227, y: 130.146 }, // C4
    { x: 57.3498, y: 129.906 },
    { x: 43.0955, y: 117.571 },
    { x: 44.3894, y: 102.076 }, // C5
    { x: 45.6832, y: 86.5809 },
    { x: 61.2824, y: 72.6404 },
    { x: 75.3365, y: 64.6286 }, // C6
    { x: 89.3906, y: 56.6168 },
    { x: 98.2791, y: 57.1921 },
    { x: 107.761, y: 54.7188 }, // C7
    { x: 117.244, y: 52.2455 },
    { x: 126.137, y: 46.9759 },
    { x: 135.515, y: 35.7629 }, // C8
    { x: 144.892, y: 24.5499 },
    { x: 154.528, y: 7.49979 },
    { x: 164.101, y: 3.18932 }, // C9
    { x: 173.674, y: -1.12119 },
    { x: 183.336, y: 7.30666 },
    { x: 191.444, y: 13.4426 }, // C10
    { x: 199.552, y: 19.5785 },
    { x: 206.292, y: 23.5674 },
    { x: 213.016, y: 27.5463 }, // C11
  ];

  // Transform points
  const transformed = points.map((p) => ({
    x: startX + ((p.x - origXMin) / xRange) * newXRange,
    y: startY + (p.y - refY), // Shift y to new startY
  }));

  // Generate path string
  const path = `
      M${transformed[0].x} ${transformed[0].y}
      C${transformed[1].x} ${transformed[1].y}, ${transformed[2].x} ${transformed[2].y}, ${transformed[3].x} ${transformed[3].y}
      C${transformed[4].x} ${transformed[4].y}, ${transformed[5].x} ${transformed[5].y}, ${transformed[6].x} ${transformed[6].y}
      C${transformed[7].x} ${transformed[7].y}, ${transformed[8].x} ${transformed[8].y}, ${transformed[9].x} ${transformed[9].y}
      C${transformed[10].x} ${transformed[10].y}, ${transformed[11].x} ${transformed[11].y}, ${transformed[12].x} ${transformed[12].y}
      C${transformed[13].x} ${transformed[13].y}, ${transformed[14].x} ${transformed[14].y}, ${transformed[15].x} ${transformed[15].y}
      C${transformed[16].x} ${transformed[16].y}, ${transformed[17].x} ${transformed[17].y}, ${transformed[18].x} ${transformed[18].y}
      C${transformed[19].x} ${transformed[19].y}, ${transformed[20].x} ${transformed[20].y}, ${transformed[21].x} ${transformed[21].y}
      C${transformed[22].x} ${transformed[22].y}, ${transformed[23].x} ${transformed[23].y}, ${transformed[24].x} ${transformed[24].y}
      C${transformed[25].x} ${transformed[25].y}, ${transformed[26].x} ${transformed[26].y}, ${transformed[27].x} ${transformed[27].y}
      C${transformed[28].x} ${transformed[28].y}, ${transformed[29].x} ${transformed[29].y}, ${transformed[30].x} ${transformed[30].y}
      C${transformed[31].x} ${transformed[31].y}, ${transformed[32].x} ${transformed[32].y}, ${transformed[33].x} ${transformed[33].y}
  `;

  // Generate SVG
  return path;
}

function generatePathHill(startX: number, startY: number, endX: number) {
  // Original path's x-range
  const origXMin = 1.47266;
  const origXMax = 224.574;
  const xRange = origXMax - origXMin; // 223.10134

  // New x-range
  const newXRange = endX - startX;

  // Original y-reference (start/end y)
  const refY = 15.4029;

  // Original path points (x, y coordinates for each command)
  const points = [
    { x: 1.47266, y: 15.4029 }, // M
    { x: 6.77101, y: 8.29619 },
    { x: 12.5083, y: 0.60077 },
    { x: 20.9227, y: 1.62138 }, // C1
    { x: 29.337, y: 2.64199 },
    { x: 41.2385, y: 11.2921 },
    { x: 51.6988, y: 12.5436 }, // C2
    { x: 62.159, y: 13.7951 },
    { x: 71.368, y: 7.51838 },
    { x: 81.0137, y: 8.80383 }, // C3
    { x: 90.6593, y: 10.0892 },
    { x: 101.572, y: 19.0476 },
    { x: 100.882, y: 27.3119 }, // C4
    { x: 100.192, y: 35.5762 },
    { x: 88.1373, y: 43.3246 },
    { x: 83.7534, y: 53.0595 }, // C5
    { x: 79.3695, y: 62.7945 },
    { x: 82.6738, y: 74.4773 },
    { x: 91.4239, y: 82.362 }, // C6
    { x: 100.174, y: 90.2468 },
    { x: 114.367, y: 94.3214 },
    { x: 127.377, y: 93.1265 }, // C7
    { x: 140.387, y: 91.9316 },
    { x: 152.235, y: 85.4556 },
    { x: 164.328, y: 73.7141 }, // C8
    { x: 176.421, y: 61.9725 },
    { x: 188.848, y: 44.8763 },
    { x: 198.934, y: 34.1066 }, // C9
    { x: 209.02, y: 23.3368 },
    { x: 216.8, y: 18.8493 },
    { x: 224.574, y: 14.365 }, // C10
  ];

  // Transform points
  const transformed = points.map((p) => ({
    x: startX + ((p.x - origXMin) / xRange) * newXRange,
    y: startY + (p.y - refY), // Shift y to new startY
  }));

  // Generate path string
  const path = `
      M${transformed[0].x} ${transformed[0].y}
      C${transformed[1].x} ${transformed[1].y}, ${transformed[2].x} ${transformed[2].y}, ${transformed[3].x} ${transformed[3].y}
      C${transformed[4].x} ${transformed[4].y}, ${transformed[5].x} ${transformed[5].y}, ${transformed[6].x} ${transformed[6].y}
      C${transformed[7].x} ${transformed[7].y}, ${transformed[8].x} ${transformed[8].y}, ${transformed[9].x} ${transformed[9].y}
      C${transformed[10].x} ${transformed[10].y}, ${transformed[11].x} ${transformed[11].y}, ${transformed[12].x} ${transformed[12].y}
      C${transformed[13].x} ${transformed[13].y}, ${transformed[14].x} ${transformed[14].y}, ${transformed[15].x} ${transformed[15].y}
      C${transformed[16].x} ${transformed[16].y}, ${transformed[17].x} ${transformed[17].y}, ${transformed[18].x} ${transformed[18].y}
      C${transformed[19].x} ${transformed[19].y}, ${transformed[20].x} ${transformed[20].y}, ${transformed[21].x} ${transformed[21].y}
      C${transformed[22].x} ${transformed[22].y}, ${transformed[23].x} ${transformed[23].y}, ${transformed[24].x} ${transformed[24].y}
      C${transformed[25].x} ${transformed[25].y}, ${transformed[26].x} ${transformed[26].y}, ${transformed[27].x} ${transformed[27].y}
      C${transformed[28].x} ${transformed[28].y}, ${transformed[29].x} ${transformed[29].y}, ${transformed[30].x} ${transformed[30].y}
  `;

  // Generate SVG
  return path;
}

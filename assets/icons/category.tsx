import React from 'react';
import { useTheme } from 'react-native-paper';
import { Svg, Rect } from 'react-native-svg';

export default function GridMenuIcon({
  isFocused = false,
}: {
  isFocused?: boolean;
}) {
  const theme = useTheme();
  const strokeColor = isFocused ? theme.colors.primary : '#666666';
  const fillColor = isFocused ? theme.colors.primary : 'none';

  const size = 23;
  const strokeWidth = 1.2;
  const vbWidth = 20;
  const vbHeight = 20;
  const scale = size / vbHeight;
  const width = vbWidth * scale;
  const height = vbHeight * scale;

  // Added padding of about 1 unit between boxes for spacing
  const rects = [
    { x: 1, y: 1, w: 8, h: 8 },  // top-left
    { x: 11, y: 1, w: 8, h: 6 }, // top-right
    { x: 11, y: 11, w: 8, h: 8 }, // bottom-right
    { x: 1, y: 13, w: 8, h: 6 },  // bottom-left
  ];

  const rx = 1.6;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${vbWidth} ${vbHeight}`}
      fill="none"
    >
      {rects.map((r, i) => (
        <Rect
          key={i}
          x={r.x}
          y={r.y}
          width={r.w}
          height={r.h}
          rx={rx}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </Svg>
  );
}

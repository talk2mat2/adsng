import React from 'react';
import { useTheme } from 'react-native-paper';
import Svg, { Path, Rect } from 'react-native-svg';

export default function HomeIcon({
  isFocused = false,
}: {
  isFocused?: boolean;
}) {
  const theme = useTheme();
  const strokeColor = isFocused ? theme.colors.primary : '#666666';
  const fillColor = isFocused ? theme.colors.primary : 'none';
  const size = 29;
  const vbWidth = 24;
  const vbHeight = 24;
  const scale = size / vbHeight;
  const width = vbWidth * scale;
  const height = vbHeight * scale;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${vbWidth} ${vbHeight}`}
      fill="none"
    >
      {/* House shape without bottom line */}
      <Path
        d="M3 9.5L12 3L21 9.5M3 9.5V20C3 20.8284 3.67157 21.5 4.5 21.5H19.5C20.3284 21.5 21 20.8284 21 20V9.5"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Door (always transparent inside) */}
      <Rect
        x="9"
        y="12"
        width="6"
        height="9.5"
        fill="white"
        stroke={isFocused ? 'white' : strokeColor}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

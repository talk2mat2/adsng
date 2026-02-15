import React from 'react';
import { useTheme } from 'react-native-paper';
import { Svg, G, Path, Circle } from 'react-native-svg';

export default function SettingsIcon({
  isFocused = false,
}: {
  isFocused: boolean;
}) {
  const theme = useTheme();
  const strokeColor = isFocused ? theme.colors.primary : '#666666';
  const fillColor = isFocused ? theme.colors.primary : 'none';
  const size = 22;
  const vbWidth = 21;
  const vbHeight = 20;
  const strokeWidth = 1.2;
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
      <G>
        {/* Outer gear body */}
        <Path
          d="M20.0423 12.63c.19-.15.24-.42.14-.66l-1.57-3.01c.03-.35.05-.71.05-1.07 0-.36-.02-.72-.05-1.07l1.57-3.01c.10-.24.05-.51-.14-.66l-2.21-1.5c-.19-.13-.45-.12-.63.03l-2.01 1.24c-.52-.4-1.08-.73-1.69-.97L12.46.55c-.04-.27-.27-.48-.55-.48h-3.82c-.28 0-.51.21-.55.48L8.05 3.02c-.61.24-1.17.57-1.69.97L4.35 2.75c-.18-.15-.44-.16-.63-.03L1.51 4.22c-.19.15-.24.42-.14.66l1.57 3.01C2.8 10 2.78 10.36 2.78 10.72c0 .36.02.72.05 1.07L1.26 14.8c-.10.24-.05.51.14.66l2.21 1.5c.19.13.45.12.63-.03l2.01-1.24c.52.4 1.08.73 1.69.97l.15 2.47c.04.27.27.48.55.48h3.82c.28 0 .51-.21.55-.48l.15-2.47c.61-.24 1.17-.57 1.69-.97l2.01 1.24c.18.15.44.16.63.03l2.21-1.5z"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner gear hub (always white) */}
        <Circle
          cx="10.5"
          cy="10"
          r="3.5"
          fill="white"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />

        {/* Center dot */}
        <Circle cx="10.5" cy="10" r="1.1" fill={strokeColor} />
      </G>
    </Svg>
  );
}

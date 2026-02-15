import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from 'react-native-paper';

const Dashboard = ({ isFocused = false }: { isFocused?: boolean }) => {
  const theme = useTheme();
  const strokeColor = isFocused ? theme.colors.primary : '#666666';
  const fillColor = isFocused ? theme.colors.primary : 'none';

  return (
    <Svg width="27" height="27" viewBox="0 0 16 16" fill="none">
      {/* Top-left box */}
      <Path
        d="M2.5 2.5H6.2V6.2H2.5V2.5Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Top-right box */}
      <Path
        d="M9.8 2.5H13.5V6.2H9.8V2.5Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bottom-left box */}
      <Path
        d="M2.5 9.8H6.2V13.5H2.5V9.8Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bottom-right box */}
      <Path
        d="M9.8 9.8H13.5V13.5H9.8V9.8Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default Dashboard;

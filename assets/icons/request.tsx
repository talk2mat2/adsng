import React from 'react';
import { useTheme } from 'react-native-paper';
import Svg, { Path } from 'react-native-svg';

const RequestIcon = ({ isFocused = false }: { isFocused?: boolean }) => {
  const theme = useTheme();
  const strokeColor = isFocused ? theme.colors.primary : '#666666';
  const fillColor = isFocused ? theme.colors.primary : 'none';

  return (
    <Svg width="27" height="27" viewBox="0 0 16 16" fill="none">
      {/* Rounded document shape */}
      <Path
        d="M4 2.5C3.44772 2.5 3 2.94772 3 3.5V13C3 13.5523 3.44772 14 4 14H12C12.5523 14 13 13.5523 13 13V5.2C13 5.03431 12.9343 4.87515 12.818 4.75896L9.24104 1.182C9.12485 1.06572 8.96569 1 8.8 1H4Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Folded corner */}
      <Path
        d="M9 1V4.5C9 4.77614 9.22386 5 9.5 5H13"
        fill="none"
        stroke={isFocused ? 'white' : strokeColor}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default RequestIcon;

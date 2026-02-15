import React from 'react';
import { Image } from 'react-native';
import { useTheme } from 'react-native-paper';
import Svg, { Path } from 'react-native-svg';

export default function ServiceIcon({
  isFocused = false,
}: {
  isFocused?: boolean;
}) {
  const theme = useTheme();

  const strokeColor = isFocused ? 'white' : '#666666';
  const fillColor = isFocused ? theme.colors.primary : 'none';

  const size = 29;
  const vbWidth = 24;
  const vbHeight = 24;
  const scale = size / vbHeight;

  return (
    <Image style={{height:27}}
      source={
        isFocused
          ? require('../../assets/service1.png')
          : require('../../assets/service2.png')
      }
      // style={sty}
    />
    // <Svg
    //   width={vbWidth * scale}
    //   height={vbHeight * scale}
    //   viewBox="0 0 24 24"
    //   fill="none"
    // >
    //   {/* Handle / top connector */}
    //   <Path
    //     d="M15.75 5.61115L14.7501 3.2998H9.7501L8.75 5.61115"
    //     stroke={strokeColor}
    //     strokeWidth={1.5}
    //     strokeLinecap="square"
    //   />

    //   {/* Main bag body (filled when focused) */}
    //   <Path
    //     fillRule="evenodd"
    //     clipRule="evenodd"
    //     d="M21.4949 5.87988V12.3799C19.0349 13.8199 15.7849 14.6899 12.2449 14.6899C8.70488 14.6899 5.46488 13.8199 3.00488 12.3799V5.87988H21.4949Z"
    //     fill={fillColor}
    //     stroke={strokeColor}
    //     strokeWidth={1.5}
    //     strokeLinecap="square"
    //   />

    //   {/* Center divider */}
    //   <Path
    //     d="M12.25 17.2265V14.6895"
    //     stroke={strokeColor}
    //     strokeWidth={1.5}
    //     strokeLinecap="square"
    //   />

    //   {/* Bottom base */}
    //   <Path
    //     d="M3.0293 15.1934L3.2183 20.7004H21.2813L21.4703 15.1934"
    //     stroke={strokeColor}
    //     strokeWidth={1.5}
    //     strokeLinecap="square"
    //   />
    // </Svg>
  );
}

// import React, { useState } from 'react';
// import {
//   View,
//   Image,
//   Dimensions,
//   TouchableOpacity,
// } from 'react-native';
// import { scale, ScaledSheet } from 'react-native-size-matters';
// import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
// import { Text } from 'react-native-paper';
// import { theme as themeColor } from '../../theme';

// type ServiceItemCardProps = {
//   image?: string | number;
//   label: string;
//   onPress?: () => void;
// };

// const ServiceItemCard = ({ image, label, onPress = () => {} }: ServiceItemCardProps) => {
//   const screenWidth = Dimensions.get('screen').width;
//   const [loading, setLoading] = useState(true);

//   const imageSource =
//     image
//       ? typeof image === 'string'
//         ? { uri: image }
//         : image
//       : { uri: 'https://cn-library.s3.eu-west-2.amazonaws.com/160311/IT.png' };

//   return (
//     <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
//       <View style={{ width: screenWidth * 0.46, alignItems: 'center' }}>
//         <View style={styles.imageWrapper}>
//           {loading && (
//             <SkeletonPlaceholder
//               borderRadius={10}
//               backgroundColor="#E1E9EE"
//               highlightColor="#F2F8FC">
//               <View style={styles.logo} />
//             </SkeletonPlaceholder>
//           )}
//           <Image
//             style={[styles.logo, loading && { opacity: 0 }]}
//             source={imageSource}
//             onLoadStart={() => setLoading(true)}
//             onLoadEnd={() => setLoading(false)}
//           />
//         </View>

//         <View style={{ height: 6 }} />
//         <Text style={styles.text}>{label}</Text>
//       </View>
//     </TouchableOpacity>
//   );
// };

// const styles = ScaledSheet.create({
//   imageWrapper: {
//     width: '90%',
//     height: scale(117),
//     borderRadius: 10,
//     overflow: 'hidden',
//     position: 'relative',
//   },
//   logo: {
//     width: '100%',
//     height: '100%',
//     borderRadius: 10,
//     resizeMode: 'cover',
//   },
//   text: {
//     fontSize: scale(13),
//     textAlign: 'left',
//     alignSelf: 'flex-start',
//     paddingLeft: 14,
//     flexWrap: 'wrap',
//     // color:"#000000"
//   },
// });

// export default ServiceItemCard;



import React, { useState } from 'react';
import { View, Dimensions, TouchableOpacity } from 'react-native';
import { scale, ScaledSheet } from 'react-native-size-matters';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { Text } from 'react-native-paper';
import FastImage from 'react-native-fast-image';
import { theme as themeColor } from '../../theme';

type ServiceItemCardProps = {
  image?: string | number;
  label: string;
  onPress?: () => void;
};

const ServiceItemCard = ({ image, label, onPress = () => {} }: ServiceItemCardProps) => {
  const screenWidth = Dimensions.get('screen').width;
  const [loading, setLoading] = useState(true);

  const imageSource =
    image
      ? typeof image === 'string'
        ? { uri: image, priority: FastImage.priority.normal }
        : image
      : { uri: 'https://cn-library.s3.eu-west-2.amazonaws.com/160311/IT.png', priority: FastImage.priority.normal };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={{ width: screenWidth * 0.46, alignItems: 'center' }}>
        <View style={styles.imageWrapper}>
          {loading && (
            <SkeletonPlaceholder
              borderRadius={10}
              backgroundColor="#E1E9EE"
              highlightColor="#F2F8FC">
              <View style={styles.logo} />
            </SkeletonPlaceholder>
          )}

          <FastImage
            style={[styles.logo, loading && { opacity: 0 }]}
            source={imageSource}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
            resizeMode={FastImage.resizeMode.cover}
          />
        </View>

        <View style={{ height: 6 }} />
        <Text style={styles.text}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = ScaledSheet.create({
  imageWrapper: {
    width: '90%',
    height: scale(117),
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  logo: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  text: {
    fontSize: scale(13),
    textAlign: 'left',
    alignSelf: 'flex-start',
    paddingLeft: 14,
    flexWrap: 'wrap',
  },
});

export default ServiceItemCard;

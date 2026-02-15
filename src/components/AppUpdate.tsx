// import React, { useEffect } from 'react';
// import { Alert, Linking, Platform } from 'react-native';
// import SpInAppUpdates, { IAUUpdateKind, StartUpdateOptions, NeedsUpdateResponse } from 'sp-react-native-in-app-updates';
// import DeviceInfo from 'react-native-device-info';

// const AppUpdateChecker: React.FC = () => {
//   useEffect(() => {
//     const checkUpdate = async () => {
//       const inAppUpdates = new SpInAppUpdates(false); // false = debug disabled

//       try {
//         const currentVersion = DeviceInfo.getVersion();
//         const result: NeedsUpdateResponse = await inAppUpdates.checkNeedsUpdate({ curVersion: currentVersion });

//         if (!result.shouldUpdate) return; // App is up-to-date

//         if (Platform.OS === 'android') {
//           // Android-specific fields exist here
//           const androidResult = result as {
//             shouldUpdate: boolean;
//             updatePriority?: number;
//             isImmediateAllowed?: boolean;
//             isFlexibleAllowed?: boolean;
//           };

//           let updateOptions: StartUpdateOptions = {};

//           if ((androidResult.updatePriority ?? 0) >= 5 && androidResult.isImmediateAllowed) {
//             // Forced Immediate update
//             updateOptions = { updateType: IAUUpdateKind.IMMEDIATE };
//           } else if (androidResult.isFlexibleAllowed) {
//             // Flexible update
//             updateOptions = { updateType: IAUUpdateKind.FLEXIBLE };
//           } else {
//             Alert.alert(
//               'Update Available',
//               'Please update the app from Play Store to continue.',
//               [{ text: 'OK' }]
//             );
//             return;
//           }

//           await inAppUpdates.startUpdate(updateOptions);
//         } else if (Platform.OS === 'ios') {
//           // iOS: prompt user to go to App Store
//           Alert.alert(
//             'Update Available',
//             'Please update the app from App Store to continue.',
//             [
//               {
//                 text: 'Update Now',
//                 onPress: () =>
//                   Linking.openURL('https://apps.apple.com/app/idYOUR_APP_ID'),
//               },
//             ]
//           );
//         }
//       } catch (error) {
//         console.log('Update check failed:', error);
//       }
//     };

//     checkUpdate();
//   }, []);

//   return null; // invisible component
// };

// export default AppUpdateChecker;

import React, { useEffect, useState } from 'react';
import { Modal, Platform } from 'react-native';
import SpInAppUpdates, {
  IAUUpdateKind,
  StartUpdateOptions,
  NeedsUpdateResponse,
} from 'sp-react-native-in-app-updates';
import DeviceInfo from 'react-native-device-info';
import ForceUpdateScreen from './uploading/forceUpdateScreen';

const AppUpdateChecker: React.FC = () => {
  const [forceUpdate, setForceUpdate] = useState(false);

  useEffect(() => {
    const checkUpdate = async () => {
      const inAppUpdates = new SpInAppUpdates(false);

      try {
        const currentVersion = DeviceInfo.getVersion();
        const result: NeedsUpdateResponse = await inAppUpdates.checkNeedsUpdate(
          { curVersion: currentVersion },
        );

        if (!result.shouldUpdate) return;

        if (Platform.OS === 'android') {
          const androidResult = result as any;

          let updateOptions: StartUpdateOptions = {};

          if (
            (androidResult.updatePriority ?? 0) >= 5 &&
            androidResult.isImmediateAllowed
          ) {
            updateOptions = { updateType: IAUUpdateKind.IMMEDIATE };
            await inAppUpdates.startUpdate(updateOptions);
          } else if (androidResult.isFlexibleAllowed) {
            updateOptions = { updateType: IAUUpdateKind.FLEXIBLE };
            await inAppUpdates.startUpdate(updateOptions);
          } else {
            // 👇 Show custom screen instead of alert
            setForceUpdate(true);
          }
        }

        if (Platform.OS === 'ios') {
          setForceUpdate(true);
        }
      } catch (error) {
        console.log('Update check failed:', error);
      }
    };

    checkUpdate();
  }, []);

  // 👇 Show full screen
  if (forceUpdate)
    return (
      <Modal visible={forceUpdate} transparent animationType="fade">
        <ForceUpdateScreen  onCancel={()=>{setForceUpdate(false)}}/>;
      </Modal>
    );

  return null;
};

export default AppUpdateChecker;

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
  Platform,
} from 'react-native';
import { Text, useTheme, ActivityIndicator, Button } from 'react-native-paper';
import {
  Camera,
  useCameraDevices,
  PhotoFile,
  CameraDevice,
} from 'react-native-vision-camera';
import { scale, verticalScale } from 'react-native-size-matters';
import { theme as themeColor } from '../../theme';
import LoadingScreen from '../uploading';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { useBusinessKycUpload } from '../../services';
import { showToast } from '../../helpers/toast';

const { width, height } = Dimensions.get('window');
const frameWidth = width * 0.85;
const frameHeight = frameWidth * 0.6;

const PhotoCapture = () => {
  const theme = useTheme();
  const camera = useRef<Camera>(null);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const [zoomValue, setZoomValue] = useState(0.3); //
  const [frontPhoto, setFrontPhoto] = useState<PhotoFile | null>(null);
  const [backPhoto, setBackPhoto] = useState<PhotoFile | null>(null);
  const [isFrontStep, setIsFrontStep] = useState(true);
  const [hasPermission, setHasPermission] = useState(false);
  const [uploading, setUploading] = useState(false);
  const route = useRoute();
  const { mode } = route.params || ({} as any);
  const devices = useCameraDevices();
  const [uploadKyc] = useBusinessKycUpload();
  const device: CameraDevice | undefined = Array.isArray(devices)
    ? devices.find(d => d.position === 'back')
    : undefined;

  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleSubmit = async () => {
    setUploading(true);

    const formData = new FormData();
    formData.append(`document[${mode}_front]`, {
      uri:
        Platform.OS === 'ios' ? frontPhoto?.path : 'file://' + frontPhoto?.path,
      type: 'image/jpeg',
      name: 'front.jpg',
    });

    formData.append(`document[${mode}_back]`, {
      uri:
        Platform.OS === 'ios' ? backPhoto?.path : 'file://' + backPhoto?.path,
      type: 'image/jpeg',
      name: 'back.jpg',
    });

    try {
      const response = await uploadKyc(formData);
      if (!response?.data?.success) {
        showToast({
          message: response?.data?.message || 'Failed to update kyc',
          type: 'danger',
        });
        return;
      }

      showToast({ message: 'Updated successfully', type: 'success' });

      setTimeout(() => {
        navigation.navigate('Join', {
          statusId: 5,
        });
      }, 2000);
    } catch (error: any) {
      if (error.response?.data?.message) {
        showToast({
          message: error.response.data.message,
          type: 'danger',
        });
      } else {
        showToast({
          message: 'Something went wrong. Please try again.',
          type: 'danger',
        });
      }
    } finally {
      setUploading(false);
    }

    //asum successsfull

    // assume error here
    // showToast({ message: 'An error occured, unable to process' });
  };
  const handleCapture = async () => {
    if (camera.current) {
      const snapshot = await camera.current.takePhoto({
        flash: 'off',
        qualityPrioritization: 'quality',
      });

      if (isFrontStep) {
        setFrontPhoto(snapshot);
        setIsFrontStep(false);
      } else {
        setBackPhoto(snapshot);
      }
    }
  };

  const handleReset = () => {
    setFrontPhoto(null);
    setBackPhoto(null);
    setIsFrontStep(true);
  };

  if (!device) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!hasPermission) {
    return (
      <View style={styles.centered}>
        <Text>No camera permission</Text>
      </View>
    );
  }
  if (uploading) {
    return <LoadingScreen title="Uploading Document" />;
  }

  const showCamera = !(frontPhoto && backPhoto);

  return (
    <View style={styles.container}>
      {/* Camera sits behind everything */}
      {showCamera && (
        <Camera
          ref={camera}
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={true}
          photo={true}
          zoom={zoomValue}
        />
      )}

      {/* Mask overlay to hide everything except frame */}
      {showCamera && (
        <View style={styles.maskContainer}>
          {/* Adjusted ratios: smaller topMask, bigger bottomMask */}
          <View style={styles.topMask} />
          <View style={styles.middleRow}>
            <View style={styles.sideMask} />
            <View style={styles.cameraFrame} />
            <View style={styles.sideMask} />
          </View>
          <View style={styles.bottomMask} />
        </View>
      )}

      {/* Text & Capture button */}
      {showCamera ? (
        <>
          <View style={styles.textContainer}>
            <Text
              variant="titleMedium"
              style={[styles.title, { color: themeColor.colors.background }]}
            >
              {isFrontStep ? 'Passport photo page' : 'Back of ID card'}
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              Position all 4 corners of the page clearly in the frame
            </Text>
          </View>

          <TouchableOpacity
            style={styles.captureButton}
            onPress={handleCapture}
          >
            <Text style={{ color: 'white', fontSize: 28 }}>
              <Image
                source={require('../../../assets/capture.png')}
                // style={sty}
              />
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.previewContainer}>
          <Text variant="titleMedium" style={styles.title}>
            Identity Verification
          </Text>
          <View style={styles.previewRow}>
            {frontPhoto && (
              <Image
                source={{ uri: 'file://' + frontPhoto.path }}
                style={styles.preview}
              />
            )}
            {backPhoto && (
              <Image
                source={{ uri: 'file://' + backPhoto.path }}
                style={styles.preview}
              />
            )}
          </View>
          <View style={{ marginTop: '20%', width: '60%' }}>
            <Button
              mode="contained"
              onPress={handleSubmit}
              style={styles.nextButton}
              labelStyle={{ color: '#fff', fontWeight: 'bold' }}
            >
              Next
            </Button>

            <Button
              mode="outlined"
              onPress={handleReset}
              style={styles.previousButton}
            >
              Retake
            </Button>
          </View>
        </View>
      )}
    </View>
  );
};

export default PhotoCapture;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  // Mask overlay (black background with transparent window)
  maskContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  // Adjusted proportions to move camera up
  topMask: {
    flex: 0.8, // smaller top area
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  middleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sideMask: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  cameraFrame: {
    width: frameWidth,
    height: frameHeight,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  bottomMask: {
    flex: 1.2, // increased bottom area to push frame up
    backgroundColor: 'rgba(0,0,0,0.9)',
  },

  // Text & capture UI
  textContainer: {
    position: 'absolute',
    bottom: '20%',
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: scale(14),
    fontWeight: '700',
    // color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  captureButton: {
    position: 'absolute',
    bottom: 40,
    backgroundColor: '#ffffff22',
    borderRadius: 50,
    padding: 16,
    alignSelf: 'center',
  },

  // Preview area
  previewContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: themeColor.colors.background,
  },
  previewRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginTop: 20,
  },
  preview: {
    width: 150,
    height: 100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'white',
  },
  previousButton: {
    borderColor: '#ccc',
    borderWidth: 1,
  },
  nextButton: {
    backgroundColor: '#A8E62F',
    paddingVertical: verticalScale(6),
    borderRadius: scale(8),
    marginBottom: verticalScale(10),
  },
});

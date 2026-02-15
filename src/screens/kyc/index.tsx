import React, { useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Button, Text, Card } from 'react-native-paper';
import { Formik } from 'formik';
import { Image } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { useGetAbusinessInfo, useUpdateBusinesskyc } from '../../services';
import { ScrollView } from 'react-native-gesture-handler';
import { scale } from 'react-native-size-matters';
import Buttons from '../../components/buttons';
import Spinner from '../../components/spinner';
import { showToast } from '../../helpers/toast';
import { NavigationProp, ParamListBase, useNavigation } from '@react-navigation/native';

type PickedFile = {
  uri: string;
  type: string;
  name: string;
};

type KycFormValues = {
  cac?: PickedFile;
  business_letter_head?: PickedFile;
  business_card?: PickedFile;
  nin?: PickedFile;
};

// const UploadBox = ({
//   label,
//   value,
//   onPick,
// }: {
//   label: string;
//   value?: PickedFile;
//   onPick: () => void;
// }) => (
//   <View style={styles.section}>
//     <Text style={styles.label}>{label}</Text>

//     <TouchableOpacity onPress={onPick}>
//       <Card style={styles.uploadBox}>
//         <Card.Content style={styles.uploadContent}>
//           <Text style={styles.dragText}>Drag and drop here</Text>
//           <Text style={styles.orText}>or</Text>
//           <Text style={styles.browseText}>Browse files</Text>
//           <Text style={styles.maxText}>Max files: 8MB</Text>

//           {value && (
//             <Text style={styles.fileName} numberOfLines={1}>
//               {value.name}
//             </Text>
//           )}
//         </Card.Content>
//       </Card>
//     </TouchableOpacity>

//     <Text style={styles.hint}>* PDF, PNG, JPEG</Text>
//   </View>
// );

const UploadBox = ({
  label,
  value,
  onPick,
}: {
  label: string;
  value?: PickedFile;
  onPick: () => void;
}) => (
  <View style={styles.section}>
    <Text style={styles.label}>{label}</Text>

    <TouchableOpacity onPress={onPick}>
      <Card style={styles.uploadBox}>
        <Card.Content style={styles.uploadContent}>
          {!value ? (
            <>
              <Text style={styles.dragText}>Drag and drop here</Text>
              <Text style={styles.orText}>or</Text>
              <Text style={styles.browseText}>Browse files</Text>
              <Text style={styles.maxText}>Max files: 8MB</Text>
            </>
          ) : (
            <>
              <Image
                source={{ uri: value.uri }}
                style={styles.preview}
                resizeMode="cover"
              />
              <Text style={styles.fileName} numberOfLines={1}>
                {value.name}
              </Text>
            </>
          )}
        </Card.Content>
      </Card>
    </TouchableOpacity>

    <Text style={styles.hint}>* PNG, JPEG</Text>
  </View>
);

export default function KycDocumentsScreen({
  handleNext,
  handleBack,
  initialData,
  businessId,
}: {
  handleNext: any;
  handleBack: any;
  initialData: any;
  businessId?: any;
}) {
  const scrollRef = useRef<ScrollView>(null);
  const [loading, setLoading] = useState(false);
  const [uploadKyc] = useUpdateBusinesskyc(businessId);
    const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const { data: dataInfo, isLoading: busiNfo } =
    useGetAbusinessInfo(businessId);
  const pickImage = async (setFieldValue: any, field: keyof KycFormValues) => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
    });

    if (result.didCancel || !result.assets?.length) return;

    const asset = result.assets[0];

    setFieldValue(field, {
      uri: asset.uri!,
      type: asset.type || 'image/jpeg',
      name: asset.fileName || `${field}.jpg`,
    });
  };

  const handleSubmit = async(values: KycFormValues) => {
    setLoading(true);
    const data = new FormData();

    if (values.cac) {
      data.append('document[cac]', values.cac as any);
    }

    if (values.business_letter_head) {
      data.append(
        'document[business_letter_head]',
        values.business_letter_head as any,
      );
    }

    if (values.nin) {
      data.append('document[nin]', values.nin as any);
    }

    if (values.business_card) {
      data.append('document[business_card]', values.business_card as any);
    }

    console.log('FORMDATA READY', data);

    try {
      const responseHours = await uploadKyc(data);
      if (!responseHours?.data?.success) {
        showToast({
          message: responseHours?.data?.message || 'Failed to update hours',
          type: 'danger',
        });
        return;
      }
      showToast({ message: 'Updated successfully', type: 'success' });

      setTimeout(() => {
        handleNext(values);
        navigation.navigate('HomeNav', { screen: 'Business' });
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
      setLoading(false);
    }
  };

  return (
    <ScrollView
      ref={scrollRef}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Formik<KycFormValues> initialValues={{}} onSubmit={handleSubmit}>
        {({ handleSubmit, setFieldValue, values }) => (
          <View style={styles.container}>
            <Text style={styles.title}>KYC Documents</Text>

            <UploadBox
              label="CAC Document"
              value={values.cac}
              onPick={() => pickImage(setFieldValue, 'cac')}
            />
            <UploadBox
              label="Business Letter Head"
              value={values.business_letter_head}
              onPick={() => pickImage(setFieldValue, 'business_letter_head')}
            />
            <UploadBox
              label="Business Card"
              value={values.business_card}
              onPick={() => pickImage(setFieldValue, 'business_card')}
            />
            <UploadBox
              label="NIN"
              value={values.nin}
              onPick={() => pickImage(setFieldValue, 'nin')}
            />
            {/* 
            <View style={styles.actions}>
              <Button mode="outlined">Cancel</Button>
              <Button
                mode="contained"
                onPress={handleSubmit}
                buttonColor="#9AD63C"
              >
                Save
              </Button>
            </View> */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 20,
              }}
            >
              <Buttons
                type="outlined"
                onPress={() => handleBack()}
                title="Cancel"
                buttonStyle={{
                  // flex: 1,
                  width: '40%',
                  // minWidth: scale(120),
                  // marginRight: scale(8),
                  // marginBottom: scale(8),
                }}
              />
              <Buttons
                disabled={loading}
                onPress={handleSubmit}
                title="Next"
                buttonStyle={{
                  // flex: 1,
                  width: '40%',
                  // minWidth: scale(120),
                  // marginLeft: scale(8),
                }}
              />
            </View>
          </View>
        )}
      </Formik>
      {loading && (
        <View style={styles.spinnerOverlay}>
          <Spinner />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: scale(16),
    backgroundColor: '#fff',
    marginBottom: 80,
  },
  spinnerOverlay: {
    ...StyleSheet.absoluteFillObject,
    // backgroundColor: 'rgba(255,255,255,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
  uploadBox: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    backgroundColor: '#FAFAFA',
  },
  uploadContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  dragText: {
    color: '#667085',
  },
  orText: {
    marginVertical: 4,
    color: '#98A2B3',
  },
  browseText: {
    color: '#9AD63C',
    fontWeight: '600',
  },
  maxText: {
    marginTop: 4,
    fontSize: 12,
    color: '#98A2B3',
  },
  hint: {
    fontSize: 12,
    color: '#667085',
    marginTop: 4,
  },
  fileName: {
    marginTop: 8,
    fontSize: 12,
    color: '#344054',
  },
  preview: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
});

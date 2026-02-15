import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  TextStyle,
} from 'react-native';
import { useField } from 'formik';
import { scale } from 'react-native-size-matters';

export default function TagInput({
  name,
  label,
  labelStyle,
}: {
  name: string;
  label: string;
  labelStyle?: TextStyle;
}) {
  const [field, meta, helpers] = useField(name);
  const { value: tags } = field;
  const { setValue } = helpers;

  const [text, setText] = useState('');

  const handleChange = (val: string) => {
    // When user presses space → create new tag
    if (val.endsWith(' ')) {
      const newTag = val.trim();
      if (newTag.length > 0) {
        setValue([...tags, newTag]);
      }
      setText('');
    } else {
      setText(val);
    }
  };

  const removeTag = (tagToRemove: string) => {
    setValue(tags.filter(t => t !== tagToRemove));
  };

  return (
    <View style={{ marginTop: 10 }}>
      <Text style={[styles.label, labelStyle]}>{label}</Text>
      <TextInput
        value={text}
        onChangeText={handleChange}
        placeholder="Type and press space to add"
        style={styles.input}
      />
      <View style={styles.tagContainer}>
        {tags.map((tag: string, index: number) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
            <TouchableOpacity onPress={() => removeTag(tag)}>
              <Text style={styles.remove}>×</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
      <Text style={[styles.label, { fontSize: 12, marginBottom: 0 }]}>
        Press the space key to add
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  label: {
    fontSize: scale(13),
    color: '#374151',
    marginBottom: 4,
    fontWeight: '500',
  },
  tag: {
    flexDirection: 'row',
    backgroundColor: '#EAF6FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginRight: 6,
    marginTop: 6,
    alignItems: 'center',
  },
  tagText: {
    fontSize: 14,
  },
  remove: {
    marginLeft: 6,
    color: 'red',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 2,
  },
});

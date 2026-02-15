import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'beeped_notification_ids';

export const getBeepedIds = async (): Promise<string[]> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? (JSON.parse(data) as string[]) : [];
};

export const addBeepedId = async (id: string) => {
  const existing = await getBeepedIds();
  if (!existing.includes(id)) {
    existing.push(id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  }
};

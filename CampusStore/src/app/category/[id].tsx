import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.content}>
          <Text style={styles.eyebrow}>CAMPUSSTORE CATEGORY</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.description}>
            Products for {category.name.toLowerCase()} are coming next.
          </Text>
        </View>
      ) : (
        <View style={styles.messageBox}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.description}>
            This category does not exist. Go back and choose one from Home.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FC',
  },
  content: {
    margin: 20,
    padding: 22,
    backgroundColor: '#FFFFFF',
    borderColor: '#E3E7F2',
    borderWidth: 1,
    borderRadius: 18,
  },
  messageBox: {
    margin: 20,
    padding: 22,
    backgroundColor: '#FFF4F1',
    borderColor: '#F1C9C0',
    borderWidth: 1,
    borderRadius: 18,
  },
  eyebrow: {
    color: '#354386',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    color: '#20253A',
    fontSize: 27,
    fontWeight: '800',
    marginTop: 8,
  },
  description: {
    color: '#656C80',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
  },
});

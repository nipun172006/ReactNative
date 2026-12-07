import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.description}>
          Browse useful items for classes, breaks and hostel life at Scaler
          School of Technology.
        </Text>

        <View style={styles.list}>
          {categories.map((category) => (
            <View key={category.id} style={styles.item}>
              <Text style={styles.itemText}>{category.name}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FC',
  },
  content: {
    padding: 20,
  },
  title: {
    color: '#20253A',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 8,
  },
  description: {
    color: '#656C80',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
  },
  list: {
    marginTop: 24,
  },
  item: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E3E7F2',
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 12,
    padding: 16,
  },
  itemText: {
    color: '#273469',
    fontSize: 16,
    fontWeight: '700',
  },
});

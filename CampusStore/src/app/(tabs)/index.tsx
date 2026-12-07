import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { categories, Category } from '@/data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View style={styles.brandContent}>
              <Text style={styles.brandName}>CAMPUSSTORE</Text>
              <Text style={styles.tagline}>Ready for your next class?</Text>
            </View>

            <View style={styles.bagIcon}>
              <Text style={styles.bagEmoji}>🎒</Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>📍</Text>
            <View style={styles.locationContent}>
              <Text style={styles.locationLabel}>YOUR CAMPUS</Text>
              <Text style={styles.locationText}>
                Scaler School of Technology, Bengaluru
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.searchLabel}>Find what you need</Text>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search notebooks, snacks, bottles..."
              placeholderTextColor="#7A8090"
              accessibilityLabel="Search campus essentials"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={() => setSearchQuery('')}
              >
                <Text style={styles.clearText}>Clear</Text>
              </Pressable>
            )}
          </View>
          {searchQuery.trim().length > 0 && (
            <Text style={styles.searchPreview}>
              Searching for: {searchQuery.trim()}
            </Text>
          )}
        </View>

        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionDescription}>
            Explore stationery, snacks, study gear, bottles and room
            essentials—all in one place for campus life.
          </Text>
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={handleCategoryPress}
              />
            ))}
          </View>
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
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  header: {
    backgroundColor: '#273469',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 20,
    borderRadius: 22,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandContent: {
    flex: 1,
    paddingRight: 12,
  },
  brandName: {
    color: '#FFCF56',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  tagline: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '700',
    lineHeight: 32,
    marginTop: 6,
  },
  bagIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagEmoji: {
    fontSize: 27,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#354386',
    borderRadius: 14,
    marginTop: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  locationIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  locationContent: {
    flex: 1,
  },
  locationLabel: {
    color: '#BEC7EF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  locationText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 3,
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  searchLabel: {
    color: '#20253A',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
  },
  searchBox: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#DDE2F0',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 15,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#20253A',
    fontSize: 15,
    paddingVertical: 0,
  },
  clearText: {
    color: '#354386',
    fontSize: 13,
    fontWeight: '700',
    paddingLeft: 8,
  },
  searchPreview: {
    color: '#656C80',
    fontSize: 13,
    marginTop: 10,
  },
  categorySection: {
    marginHorizontal: 20,
    marginTop: 32,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderColor: '#E3E7F2',
    borderWidth: 1,
    borderRadius: 18,
  },
  sectionTitle: {
    color: '#20253A',
    fontSize: 23,
    fontWeight: '700',
  },
  sectionDescription: {
    color: '#656C80',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
  },
});

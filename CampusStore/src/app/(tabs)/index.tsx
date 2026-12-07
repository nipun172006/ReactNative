import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Image,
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
import { colors, contentWidth, systemFont } from '@/theme';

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
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.brand}>
          <View style={styles.brandIcon}>
            <View style={styles.bagHandle} />
            <View style={styles.bag} />
          </View>
          <View style={styles.brandCopy}>
            <Text style={styles.brandName}>CampusStore</Text>
            <Text style={styles.campus}>Scaler School of Technology, Bengaluru</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <Image
            accessible={false}
            source={require('../../../assets/campus-hero.jpg')}
            style={styles.heroImage}
          />
          <View style={styles.heroShade} />
          <View style={styles.heroCopy}>
            <Text accessibilityRole="header" style={styles.heroTitle}>
              Ready for{'\n'}your next{'\n'}
              <Text style={styles.highlight}>class?</Text>
            </Text>
            <Text style={styles.heroDescription}>Everyday campus essentials.</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.navigate('/explore')}
              style={({ pressed }) => [styles.heroButton, pressed && styles.pressed]}
            >
              <Text style={styles.heroButtonText}>Browse the store  ↗</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.searchBox}>
          <View style={styles.searchIcon}>
            <View style={styles.lens} />
            <View style={styles.lensHandle} />
          </View>
          <TextInput
            style={styles.searchInput}
            placeholder="Search campus essentials"
            placeholderTextColor={colors.muted}
            selectionColor={colors.accent}
            accessibilityLabel="Search campus essentials"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>
        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>
        )}

        <View style={styles.categorySection}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionDescription}>
            From lecture notes to late-night snacks.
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
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    width: '100%',
    maxWidth: contentWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 22 },
  brandIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagHandle: {
    width: 9, height: 7, borderWidth: 2, borderColor: colors.darkText,
    borderTopLeftRadius: 5, borderTopRightRadius: 5, marginBottom: -2,
  },
  bag: { width: 18, height: 14, borderRadius: 4, backgroundColor: colors.darkText },
  brandCopy: { flex: 1 },
  brandName: { fontFamily: systemFont, color: colors.text, fontSize: 20, fontWeight: '700', letterSpacing: -0.45 },
  campus: { fontFamily: systemFont, color: colors.muted, fontSize: 12, marginTop: 3 },
  hero: {
    minHeight: 260,
    backgroundColor: '#1A2415',
    borderColor: '#36442E',
    borderWidth: 1,
    borderRadius: 26,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  heroImage: { position: 'absolute', width: '100%', height: '100%', right: 0, top: 0 },
  heroShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10, 14, 9, 0.19)',
  },
  heroCopy: { alignItems: 'flex-start', padding: 20 },
  heroTitle: {
    fontFamily: systemFont,
    color: colors.text,
    fontSize: 38,
    lineHeight: 40,
    fontWeight: '700',
    letterSpacing: -1.5,
  },
  highlight: { color: colors.accent },
  heroDescription: {
    fontFamily: systemFont,
    color: '#DEE5D9',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 10,
    maxWidth: 168,
  },
  heroButton: {
    backgroundColor: colors.accent,
    borderRadius: 24,
    paddingHorizontal: 14,
    minHeight: 44,
    justifyContent: 'center',
    marginTop: 16,
  },
  heroButtonText: { fontFamily: systemFont, color: colors.darkText, fontSize: 13, fontWeight: '600' },
  pressed: { opacity: 0.78 },
  searchBox: {
    minHeight: 52,
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
    gap: 10,
  },
  searchIcon: { width: 19, height: 19 },
  lens: { width: 14, height: 14, borderRadius: 7, borderColor: colors.muted, borderWidth: 1.5 },
  lensHandle: {
    position: 'absolute', left: 11, top: 12, width: 7, height: 1.5,
    backgroundColor: colors.muted, transform: [{ rotate: '45deg' }],
  },
  searchInput: { fontFamily: systemFont, flex: 1, color: colors.text, fontSize: 15, minHeight: 48 },
  clearButton: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 6 },
  clearText: { fontFamily: systemFont, color: colors.accent, fontSize: 13, fontWeight: '600' },
  searchPreview: { fontFamily: systemFont, color: colors.muted, fontSize: 13, marginTop: 9 },
  categorySection: { marginTop: 27 },
  sectionTitle: { fontFamily: systemFont, color: colors.text, fontSize: 25, fontWeight: '700', letterSpacing: -0.65 },
  sectionDescription: { fontFamily: systemFont, color: colors.muted, fontSize: 14, marginTop: 5 },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginTop: 15,
  },
});

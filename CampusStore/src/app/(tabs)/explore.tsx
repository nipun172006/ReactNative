import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';
import { images } from '@/data/images';
import { colors, contentWidth, systemFont } from '@/theme';

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>Explore</Text>
        <Text style={styles.description}>Find what you need for class and campus life.</Text>

        <View style={styles.list}>
          {categories.map((category) => (
            <Pressable
              key={category.id}
              accessibilityRole="button"
              accessibilityLabel={`Open ${category.name}`}
              onPress={() => router.push({
                pathname: '/category/[id]',
                params: { id: category.id },
              })}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            >
              <Image source={images[category.image]} accessible={false} style={styles.thumbnail} />
              <Text style={styles.name}>{category.name}</Text>
              <Text accessible={false} style={styles.arrow}>↗</Text>
            </Pressable>
          ))}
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
    paddingVertical: 26,
  },
  title: { fontFamily: systemFont, color: colors.text, fontSize: 34, fontWeight: '700', letterSpacing: -0.85 },
  description: { fontFamily: systemFont, color: colors.muted, fontSize: 15, lineHeight: 21, marginTop: 7 },
  list: { marginTop: 24, gap: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 17,
    backgroundColor: colors.surface,
    padding: 9,
    paddingRight: 16,
  },
  pressed: { opacity: 0.75 },
  thumbnail: { width: 56, height: 56, borderRadius: 11, backgroundColor: colors.border },
  name: { fontFamily: systemFont, flex: 1, color: colors.text, fontSize: 16, fontWeight: '600' },
  arrow: { color: colors.accent, fontSize: 17 },
});

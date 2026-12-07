import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Category } from '@/data/categories';
import { images } from '@/data/images';
import { colors, systemFont } from '@/theme';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({
  category,
  onPress,
}: CategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.photo}>
        <Image
          source={images[category.image]}
          style={styles.image}
          accessible={false}
        />
      </View>
      <View style={styles.caption}>
        <Text style={styles.name}>{category.name}</Text>
        <Text accessible={false} style={styles.arrow}>↗</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.75,
  },
  photo: {
    aspectRatio: 1.35,
    backgroundColor: colors.border,
  },
  image: { width: '100%', height: '100%' },
  caption: {
    minHeight: 50,
    paddingHorizontal: 11,
    paddingVertical: 9,
    gap: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontFamily: systemFont,
    flex: 1,
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  arrow: { color: colors.accent, fontSize: 15 },
});

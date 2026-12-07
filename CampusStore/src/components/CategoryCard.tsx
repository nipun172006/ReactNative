import { Image, Pressable, StyleSheet, Text } from 'react-native';

import { Category } from '@/data/categories';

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
      <Image
        source={{ uri: category.image }}
        style={styles.image}
        accessibilityLabel={category.name}
      />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderColor: '#E3E7F2',
    borderWidth: 1,
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.75,
  },
  image: {
    width: '100%',
    height: 110,
    backgroundColor: '#E8EBF4',
  },
  name: {
    color: '#20253A',
    fontSize: 15,
    fontWeight: '700',
    padding: 12,
  },
});

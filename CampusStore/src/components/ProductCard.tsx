import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Product } from '@/data/products';
import { images } from '@/data/images';
import { colors, systemFont } from '@/theme';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.photo}>
        <Image
          source={images[product.image]}
          style={styles.image}
          accessibilityLabel={product.name}
        />
      </View>

      <View style={styles.details}>
        <Text numberOfLines={2} style={styles.name}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            onPress={() => onAdd(product)}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 19,
    marginBottom: 14,
    overflow: 'hidden',
  },
  photo: {
    aspectRatio: 1.04,
    backgroundColor: colors.border,
  },
  image: { width: '100%', height: '100%' },
  details: {
    padding: 11,
  },
  name: {
    fontFamily: systemFont,
    minHeight: 40,
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },
  quantity: {
    fontFamily: systemFont,
    color: colors.muted,
    fontSize: 13,
    marginTop: 5,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 9,
  },
  price: {
    fontFamily: systemFont,
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  addButton: {
    backgroundColor: colors.accent,
    borderRadius: 22,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  addText: {
    fontFamily: systemFont,
    color: colors.darkText,
    fontSize: 12,
    fontWeight: '800',
  },
});

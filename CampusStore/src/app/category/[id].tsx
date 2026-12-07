import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { images } from '@/data/images';
import { Product, products } from '@/data/products';
import { colors, contentWidth, systemFont } from '@/theme';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter(
    (product) => product.categoryId === id,
  );

  const handleAdd = (product: Product) => {
    Alert.alert(
      'Cart coming soon',
      `${product.name} can be added in a future update.`,
    );
  };

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.safeArea}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.productColumn}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.productRow}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.headingBox}>
              <View style={styles.headingCopy}>
                <Text style={styles.title}>{category.name}</Text>
                <Text style={styles.description}>
                  {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
                </Text>
              </View>
              <Image source={images[category.image]} style={styles.categoryImage} accessible={false} />
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No products yet</Text>
              <Text style={styles.emptyText}>
                We are still adding items to {category.name}.
              </Text>
            </View>
          }
        />
      ) : (
        <View style={styles.messageBox}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.description}>
            Choose a category from the CampusStore home screen.
          </Text>
          <Link href="/" asChild>
            <Pressable style={styles.homeButton}>
              <Text style={styles.homeButtonText}>Go to Home</Text>
            </Pressable>
          </Link>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    width: '100%',
    maxWidth: contentWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
  },
  headingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    paddingLeft: 17,
    marginBottom: 18,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 22,
  },
  headingCopy: { flex: 1 },
  categoryImage: { width: 82, height: 82, borderRadius: 14, backgroundColor: colors.border },
  productRow: {
    justifyContent: 'space-between',
  },
  productColumn: {
    width: '48%',
  },
  messageBox: {
    width: '90%',
    maxWidth: contentWidth - 40,
    alignSelf: 'center',
    marginTop: 16,
    padding: 22,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
  },
  title: {
    fontFamily: systemFont,
    color: colors.text,
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.9,
  },
  notFoundTitle: {
    fontFamily: systemFont,
    color: colors.text,
    fontSize: 27,
    fontWeight: '800',
  },
  description: {
    fontFamily: systemFont,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 5,
  },
  homeButton: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 44,
    marginTop: 15,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: colors.accent,
  },
  homeButtonText: { fontFamily: systemFont, color: colors.darkText, fontWeight: '600' },
  emptyText: {
    fontFamily: systemFont,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: 6,
  },
  emptyBox: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
  },
  emptyTitle: {
    fontFamily: systemFont,
    color: colors.text,
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'center',
  },
});

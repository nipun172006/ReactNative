import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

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
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.productColumn}>
              <ProductCard
                product={item}
                onAdd={handleAdd}
              />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.productRow}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.headingBox}>
              <Text style={styles.eyebrow}>CAMPUSSTORE CATEGORY</Text>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.description}>
                {categoryProducts.length} products available for campus life.
              </Text>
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
  listContent: {
    padding: 20,
    paddingBottom: 32,
  },
  headingBox: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderColor: '#E3E7F2',
    borderWidth: 1,
    borderRadius: 18,
  },
  productRow: {
    justifyContent: 'space-between',
  },
  productColumn: {
    width: '48%',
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
  notFoundTitle: {
    color: '#9B3427',
    fontSize: 27,
    fontWeight: '800',
  },
  description: {
    color: '#656C80',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
  },
  emptyText: {
    color: '#656C80',
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: 6,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E3E7F2',
    borderWidth: 1,
    borderRadius: 16,
    marginTop: 18,
    padding: 24,
  },
  emptyTitle: {
    color: '#20253A',
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'center',
  },
});

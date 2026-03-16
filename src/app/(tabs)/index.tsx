import React from 'react';
import { View, StyleSheet, FlatList, Image, SafeAreaView, TextInput } from 'react-native';
import { Typography } from '../../components/ui/Typography';
import { Card } from '../../components/ui/Card';
import { Spacing as LayoutSpacing } from '../../constants/Spacing';
import { useThemeColor } from '../../hooks/useThemeColor';
import { formatIndianRupee, calculateDiscountPercentage } from '../../utils/helpers/formatters';
import { Search } from 'lucide-react-native';

const MOCK_PRODUCTS = [
  { id: '1', name: 'Wireless Headphones', original: 2999, price: 1999, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
  { id: '2', name: 'Smart Watch', original: 4999, price: 3499, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' },
  { id: '3', name: 'Gaming Mouse', original: 1499, price: 999, img: 'https://images.unsplash.com/photo-1527814050087-379381547928?w=500&q=80' },
  { id: '4', name: 'Mechanical Keyboard', original: 5999, price: 4499, img: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&q=80' },
];

export default function HomeMarketplaceScreen() {
  const themeColors = useThemeColor();

  const renderProduct = ({ item }: { item: typeof MOCK_PRODUCTS[0] }) => (
    <Card style={styles.productCard} noPadding>
      <Image source={{ uri: item.img }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Typography variant="body" numberOfLines={1}>{item.name}</Typography>
        <View style={styles.priceRow}>
          <Typography variant="body" weight="bold">
            {formatIndianRupee(item.price)}
          </Typography>
          <Typography variant="caption" color="muted" className="line-through ml-1">
            {formatIndianRupee(item.original)}
          </Typography>
        </View>
        <Typography variant="caption" color="success">
          {calculateDiscountPercentage(item.original, item.price)} OFF
        </Typography>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Search Header */}
      <View style={[styles.header, { backgroundColor: themeColors.surface }]}>
        <View style={[styles.searchContainer, { backgroundColor: themeColors.inputBackground }]}>
          {/* @ts-ignore */}
          <Search color={themeColors.textMuted as string} size={20} />
          <TextInput 
            placeholder="Search products..." 
            style={[styles.searchInput, { color: themeColors.text }]}
            placeholderTextColor={themeColors.textMuted}
          />
        </View>
      </View>

      <FlatList
        data={MOCK_PRODUCTS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Card style={styles.bannerRow} elevation={1}>
              <Typography variant="h2" className="text-white">Mega Sale Deals</Typography>
              <Typography variant="body" className="text-white">Up to 80% off on electronics</Typography>
            </Card>
            <Typography variant="h2" style={styles.sectionTitle}>Featured Products</Typography>
          </View>
        }
        renderItem={renderProduct}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: LayoutSpacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: LayoutSpacing.md,
    paddingVertical: LayoutSpacing.sm,
    borderRadius: 9999,
  },
  searchInput: {
    flex: 1,
    marginLeft: LayoutSpacing.sm,
  },
  listContent: {
    padding: LayoutSpacing.md,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: LayoutSpacing.md,
  },
  listHeader: {
    marginBottom: LayoutSpacing.lg,
  },
  bannerRow: {
    padding: LayoutSpacing.xl,
    borderRadius: 16,
    marginBottom: LayoutSpacing.lg,
    alignItems: 'center',
    backgroundColor: '#007AFF', // keep this visually distinct for the banner as a design choice, or switch to themeColors.primary inline
  },
  sectionTitle: {
    marginBottom: LayoutSpacing.sm,
  },
  productCard: {
    width: '48%',
  },
  productImage: {
    width: '100%',
    height: 150,
  },
  productInfo: {
    padding: LayoutSpacing.sm,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
});

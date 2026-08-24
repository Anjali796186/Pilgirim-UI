import React, { useMemo, useState } from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import Header from "../components/Header";
import ProductCard from "../components/ProductCard";

import { products } from "../data/products";
import { COLORS } from "../theme/colors";
import { useCart } from "../context/CartContext";

const ProductListScreen = ({ navigation, route }) => {
  const { addToCart } = useCart();

  const [sort, setSort] = useState(false);

  const category = route.params?.category;
  const search = route.params?.search;

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (category) {
      data = data.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase(),
      );
    }

    if (search) {
      data = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (sort) {
      data.sort((a, b) => a.price - b.price);
    }

    return data;
  }, [category, search, sort]);

  return (
    <View style={styles.container}>
      <Header navigation={navigation} />

      {/* Banner */}

      <View style={styles.banner}>
        <Text style={styles.new}>NEW LAUNCH</Text>

        <Text style={styles.bannerTitle}>5% Niacinamide</Text>

        <Text style={styles.bannerTitle}>Hydra Glow Gel Sunscreen</Text>

        <Text style={styles.bannerSmall}>Stronger Safer SPF 50+ PA++++</Text>
      </View>

      {/* Filter */}

      <View style={styles.filters}>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setSort(!sort)}
        >
          <Text>☷ Sort</Text>
          <Text>⌄</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterButton}>
          <Text>⚱ Filter</Text>
          <Text>⌄</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.categoryButton, styles.selected]}>
          <Text style={styles.selectedText}>Sunscreens</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.categoryButton}>
          <Text>Face Care</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.count}>{filteredProducts.length} Products</Text>

      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onAdd={addToCart}
            onPress={() =>
              navigation.navigate("ProductDetails", {
                product: item,
              })
            }
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  banner: {
    height: 150,
    backgroundColor: "#DFF7FA",
    padding: 15,
    justifyContent: "center",
  },

  new: {
    color: "#678F34",
    fontSize: 10,
    fontWeight: "bold",
  },

  bannerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#087A83",
  },

  bannerSmall: {
    marginTop: 5,
    fontSize: 11,
    color: "#555",
  },

  filters: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },

  filterButton: {
    height: 40,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  categoryButton: {
    height: 40,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    paddingHorizontal: 14,
    justifyContent: "center",
  },

  selected: {
    backgroundColor: "#EAF7F7",
    borderColor: "#6CAEB0",
  },

  selectedText: {
    color: "#438C90",
  },

  count: {
    fontSize: 15,
    marginHorizontal: 15,
    marginBottom: 8,
    color: "#444",
  },

  list: {
    paddingHorizontal: 12,
    paddingBottom: 30,
  },

  row: {
    justifyContent: "space-between",
  },
});

export default ProductListScreen;

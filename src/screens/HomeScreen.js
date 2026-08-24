import React from "react";

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import SearchBar from "../components/SearchBar";
import OfferBanner from "../components/OfferBanner";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";

import { categories } from "../data/categories";
import { products } from "../data/products";
import { COLORS } from "../theme/colors";

import { useCart } from "../context/CartContext";

const HomeScreen = ({ navigation }) => {
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <SearchBar onPress={() => navigation.navigate("Search")} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner */}

        <OfferBanner />

        {/* Categories */}

        <View style={styles.section}>
          <Text style={styles.heading}>Shop by categories</Text>

          <View style={styles.categories}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={() =>
                  navigation.navigate("ProductList", {
                    category: category.name,
                  })
                }
              />
            ))}
          </View>
        </View>

        {/* Bestseller */}

        <View style={styles.section}>
          <View style={styles.titleRow}>
            <View>
              <Text style={styles.heading}>Bestseller</Text>

              <Text style={styles.subHeading}>
                Unmissable Favorites You'll Adore
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate("ProductList")}
            >
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.products}>
            {products.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
                onPress={() =>
                  navigation.navigate("ProductDetails", {
                    product,
                  })
                }
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  section: {
    paddingHorizontal: 14,
    paddingTop: 20,
  },

  heading: {
    fontSize: 23,
    fontWeight: "700",
    color: COLORS.text,
  },

  subHeading: {
    fontSize: 15,
    marginTop: 6,
    color: "#555",
  },

  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 14,
    justifyContent: "space-between",
  },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  seeAll: {
    fontSize: 14,
    color: "#555",
  },

  products: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 15,
  },
});

export default HomeScreen;

import React from "react";

import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../theme/colors";

const ProductCard = ({ product, onPress, onAdd }) => {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onPress}>
        <View style={styles.imageContainer}>
          {product.badge ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{product.badge}</Text>
            </View>
          ) : null}

          <Image source={product.image} style={styles.image} />

          <View style={styles.rating}>
            <Text style={styles.ratingText}>{product.rating} ★</Text>
          </View>
        </View>

        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>

          <Text style={styles.description} numberOfLines={1}>
            {product.description}
          </Text>

          <Text style={styles.size}>{product.size}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{product.price}</Text>

            {product.oldPrice && (
              <Text style={styles.oldPrice}>₹{product.oldPrice}</Text>
            )}
          </View>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.addButton} onPress={() => onAdd(product)}>
        <Text style={styles.addText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "48%",
    marginBottom: 18,
  },

  imageContainer: {
    height: 205,
    backgroundColor: "#FAFAFA",
    position: "relative",
    borderRadius: 5,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },

  badge: {
    position: "absolute",
    top: 8,
    left: 0,
    backgroundColor: "#08796F",
    paddingHorizontal: 7,
    paddingVertical: 5,
    zIndex: 2,
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "bold",
  },

  rating: {
    position: "absolute",
    bottom: 8,
    right: 8,
  },

  ratingText: {
    fontSize: 12,
    color: "#555",
  },

  info: {
    paddingTop: 8,
    paddingHorizontal: 4,
  },

  name: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.text,
    lineHeight: 19,
  },

  description: {
    marginTop: 5,
    color: "#777",
    fontSize: 11,
  },

  size: {
    marginTop: 6,
    fontSize: 11,
    color: "#777",
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 7,
    gap: 7,
  },

  price: {
    fontSize: 17,
    fontWeight: "bold",
  },

  oldPrice: {
    color: "#999",
    textDecorationLine: "line-through",
    fontSize: 12,
  },

  addButton: {
    marginTop: 8,
    height: 43,
    backgroundColor: COLORS.primary,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },

  addText: {
    fontWeight: "600",
    fontSize: 14,
  },
});

export default ProductCard;

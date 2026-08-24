import React from "react";

import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

const CategoryCard = ({ category, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image source={category.image} style={styles.image} />

      <View style={styles.overlay} />

      <Text style={styles.title}>{category.name}</Text>

      <View style={styles.arrow}>
        <Text style={styles.arrowText}>›</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 105,
    height: 145,
    borderRadius: 12,
    overflow: "hidden",
    marginRight: 10,
    marginBottom: 10,
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.12)",
  },

  title: {
    position: "absolute",
    bottom: 12,
    left: 7,
    right: 5,
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 13,
  },

  arrow: {
    position: "absolute",
    right: 5,
    bottom: 7,
    width: 19,
    height: 19,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  arrowText: {
    fontSize: 17,
    lineHeight: 17,
    color: "#111",
  },
});

export default CategoryCard;

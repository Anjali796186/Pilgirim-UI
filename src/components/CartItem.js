import React from "react";

import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

import QuantitySelector from "./QuantitySelector";

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  return (
    <View style={styles.container}>
      <Image source={item.image} style={styles.image} />

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={2}>
            {item.name}
          </Text>

          <TouchableOpacity onPress={onRemove}>
            <Text style={styles.close}>×</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.size}>{item.size}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>₹{item.price}</Text>

          <QuantitySelector
            quantity={item.quantity}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 14,
    marginVertical: 7,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 8,
    padding: 10,
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
  },

  image: {
    width: 85,
    height: 100,
    resizeMode: "contain",
  },

  info: {
    flex: 1,
    marginLeft: 10,
  },

  titleRow: {
    flexDirection: "row",
  },

  name: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 19,
  },

  close: {
    fontSize: 22,
    color: "#555",
    paddingLeft: 5,
  },

  size: {
    marginTop: 5,
    fontSize: 12,
    color: "#777",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },

  price: {
    fontSize: 17,
    fontWeight: "bold",
  },
});

export default CartItem;

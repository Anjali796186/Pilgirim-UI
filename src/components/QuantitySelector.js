import React from "react";

import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const QuantitySelector = ({ quantity, onIncrease, onDecrease }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onDecrease} style={styles.button}>
        <Text style={styles.text}>−</Text>
      </TouchableOpacity>

      <Text style={styles.quantity}>{quantity}</Text>

      <TouchableOpacity onPress={onIncrease} style={styles.button}>
        <Text style={styles.text}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 5,
    height: 35,
  },

  button: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
  },

  text: {
    fontSize: 20,
  },

  quantity: {
    width: 25,
    textAlign: "center",
    fontWeight: "600",
  },
});

export default QuantitySelector;

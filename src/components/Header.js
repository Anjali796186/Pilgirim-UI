import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../theme/colors";
import { useCart } from "../context/CartContext";

const Header = ({ navigation }) => {
  const { totalItems } = useCart();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation?.goBack()}>
        <Ionicons name="arrow-back" size={25} color={COLORS.black} />
      </TouchableOpacity>

      <View style={styles.right}>
        <TouchableOpacity onPress={() => navigation?.navigate("Search")}>
          <Ionicons name="search-outline" size={25} color={COLORS.black} />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="heart-outline" size={26} color={COLORS.black} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation?.navigate("Cart")}>
          <Ionicons name="cart-outline" size={26} color={COLORS.black} />

          {totalItems > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{totalItems}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.white,
  },

  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },

  badge: {
    position: "absolute",
    right: -6,
    top: -5,
    backgroundColor: "#D60000",
    width: 17,
    height: 17,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "bold",
  },
});

export default Header;

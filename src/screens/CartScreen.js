import React from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import Header from "../components/Header";
import CartItem from "../components/CartItem";

import { COLORS } from "../theme/colors";
import { useCart } from "../context/CartContext";

const CartScreen = ({ navigation }) => {
  const {
    cart,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  return (
    <View style={styles.container}>
      <Header navigation={navigation} />

      <Text style={styles.title}>My Cart ({cart.length} Products)</Text>

      {/* Offer progress */}

      <View style={styles.offerContainer}>
        <Text style={styles.offerText}>
          Add 1 more eligible product/s to avail BUY ANY 3 AT ₹879
        </Text>

        <View style={styles.progress}>
          <View style={styles.progressLine} />

          <View style={styles.circle}>
            <Text>🎁</Text>
          </View>

          <View style={styles.circleInactive}>
            <Text>🎁</Text>
          </View>
        </View>

        <View style={styles.progressText}>
          <Text>BUY ANY 3 AT{"\n"}₹879</Text>

          <Text>BUY ANY 7 AT{"\n"}₹1947</Text>
        </View>
      </View>

      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Your cart is empty</Text>
        </View>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <CartItem
              item={item}
              onIncrease={() => increaseQuantity(item.id)}
              onDecrease={() => decreaseQuantity(item.id)}
              onRemove={() => removeFromCart(item.id)}
            />
          )}
          ListFooterComponent={
            <>
              {/* Steal the Deal */}

              <View style={styles.dealSection}>
                <Text style={styles.dealTitle}>🎉 Steal The Deal!</Text>

                <View style={styles.dealCard}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.dealName}>Vitamin C Gel Face Wash</Text>

                    <Text style={styles.dealDescription}>Brightens Skin</Text>

                    <Text style={styles.dealPrice}>₹149</Text>
                  </View>

                  <TouchableOpacity style={styles.dealButton}>
                    <Text>Add</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Coupons */}

              <View style={styles.couponSection}>
                <Text style={styles.couponTitle}>Available Coupons</Text>

                <View style={styles.couponCard}>
                  <Text style={styles.couponText}>🏷 BUY ANY 3 AT ₹879</Text>

                  <TouchableOpacity style={styles.applyButton}>
                    <Text>Apply</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={{ height: 120 }} />
            </>
          }
        />
      )}

      {/* Checkout */}

      <View style={styles.checkout}>
        <Text style={styles.total}>₹{totalPrice}</Text>

        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutText}>Go to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    paddingHorizontal: 15,
    marginBottom: 8,
  },

  offerContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  offerText: {
    fontSize: 12,
    color: "#444",
  },

  progress: {
    height: 35,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  progressLine: {
    position: "absolute",
    left: 20,
    right: 20,
    height: 2,
    backgroundColor: "#DDD",
  },

  circle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#4A8F91",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  circleInactive: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#DDD",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  progressText: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 4,
    fontSize: 10,
  },

  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyText: {
    fontSize: 18,
    color: "#777",
  },

  dealSection: {
    marginTop: 10,
    paddingHorizontal: 14,
  },

  dealTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  dealCard: {
    minHeight: 100,
    borderRadius: 10,
    backgroundColor: "#F4F8E9",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  dealName: {
    fontSize: 15,
    fontWeight: "600",
  },

  dealDescription: {
    marginTop: 4,
    fontSize: 12,
    color: "#666",
  },

  dealPrice: {
    marginTop: 8,
    fontSize: 17,
    fontWeight: "bold",
    color: "#168A43",
  },

  dealButton: {
    backgroundColor: "#F5B900",
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 7,
  },

  couponSection: {
    paddingHorizontal: 14,
    marginTop: 20,
  },

  couponTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  couponCard: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  couponText: {
    fontWeight: "600",
  },

  applyButton: {
    borderWidth: 1,
    borderColor: "#AAA",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },

  checkout: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 75,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#DDD",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },

  total: {
    fontSize: 20,
    fontWeight: "600",
  },

  checkoutButton: {
    backgroundColor: COLORS.primary,
    height: 50,
    width: 230,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  checkoutText: {
    fontSize: 15,
    fontWeight: "600",
  },
});

export default CartScreen;

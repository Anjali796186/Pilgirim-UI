import React from "react";

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { useCart } from "../context/CartContext";

const ProductDetailsScreen = ({ navigation, route }) => {
  const product = route.params?.product;

  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useCart();

  if (!product) {
    return (
      <View style={styles.emptyContainer}>
        <Text>Product not found</Text>
      </View>
    );
  }

  // Find this product inside cart
  const cartItem = cart.find((item) => item.id === product.id);

  // Current quantity
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <View style={styles.container}>
      {/* ================= HEADER ================= */}

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerIcon}
        >
          <Ionicons name="arrow-back" size={25} color="#111" />
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => navigation.navigate("Search")}>
            <Ionicons name="search-outline" size={25} color="#111" />
          </TouchableOpacity>

          <TouchableOpacity>
            <Ionicons name="heart-outline" size={27} color="#111" />
          </TouchableOpacity>

          {/* CART */}

          <TouchableOpacity
            onPress={() => navigation.navigate("Cart")}
            style={styles.cartIconContainer}
          >
            <Ionicons name="cart-outline" size={27} color="#111" />

            {/* CART BADGE */}

            {cart.length > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* ================= CONTENT ================= */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* PRODUCT IMAGE */}

        <View style={styles.imageContainer}>
          <Image source={product.image} style={styles.image} />

          {/* OFFER */}

          <View style={styles.offerBadge}>
            <Text style={styles.offerText}>BUY2@649</Text>
          </View>

          {/* DOTS */}

          <View style={styles.dots}>
            <View style={styles.activeDot} />

            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* ================= PRODUCT INFO ================= */}

        <View style={styles.content}>
          <Text style={styles.launch}>{product.badge || "NEW LAUNCH"}</Text>

          {/* TITLE */}

          <View style={styles.titleRow}>
            <Text style={styles.title}>{product.name}</Text>

            <View style={styles.icons}>
              <TouchableOpacity>
                <Ionicons name="share-social-outline" size={25} color="#333" />
              </TouchableOpacity>

              <TouchableOpacity>
                <Ionicons name="heart-outline" size={27} color="#333" />
              </TouchableOpacity>
            </View>
          </View>

          {/* DESCRIPTION */}

          <Text style={styles.description}>{product.description}</Text>

          {/* PRICE */}

          <Text style={styles.price}>₹{product.price}</Text>

          <Text style={styles.tax}>MRP inclusive of all taxes</Text>

          {/* RATING */}

          <View style={styles.ratingRow}>
            <View style={styles.rating}>
              <Text style={styles.ratingText}>★ {product.rating || "4.5"}</Text>
            </View>

            <Text style={styles.reviews}>
              {product.reviews || 0} Verified reviews
            </Text>
          </View>

          {/* OFFERS */}

          <Text style={styles.offerTitle}>Active Offers</Text>

          <View style={styles.offerCards}>
            <View style={styles.offerCard}>
              <Text style={styles.offerCardText}>EXTRA</Text>
            </View>

            <View style={styles.offerCard}>
              <Text style={styles.offerCardText}>SAVE</Text>
            </View>

            <View style={styles.offerCard}>
              <Text style={styles.offerCardText}>OFFER</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* ================= BOTTOM ================= */}

      <View style={styles.bottom}>
        {/* PRICE */}

        <View>
          <Text style={styles.bottomPrice}>
            ₹{product.price * (quantity || 1)}
          </Text>

          {quantity > 0 && (
            <Text style={styles.bottomQuantity}>
              {quantity} item
              {quantity > 1 ? "s" : ""}
            </Text>
          )}
        </View>

        {/* ADD TO CART / QUANTITY */}

        {quantity === 0 ? (
          <TouchableOpacity
            style={styles.addButton}
            activeOpacity={0.8}
            onPress={() => {
              addToCart(product);
            }}
          >
            <Ionicons name="cart-outline" size={20} color="#111" />

            <Text style={styles.addButtonText}>Add to Cart</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.quantityContainer}>
            {/* MINUS */}

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => decreaseQuantity(product.id)}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>

            {/* NUMBER */}

            <View style={styles.quantityValue}>
              <Text style={styles.quantityText}>{quantity}</Text>
            </View>

            {/* PLUS */}

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => increaseQuantity(product.id)}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  header: {
    height: 58,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
  },

  headerIcon: {
    padding: 5,
  },

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },

  cartIconContainer: {
    position: "relative",
  },

  cartBadge: {
    position: "absolute",
    top: -7,
    right: -8,
    minWidth: 17,
    height: 17,
    borderRadius: 10,
    backgroundColor: "#E53935",
    alignItems: "center",
    justifyContent: "center",
  },

  cartBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },

  scrollContent: {
    paddingBottom: 20,
  },

  imageContainer: {
    height: 470,
    backgroundColor: "#FFFFFF",
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },

  offerBadge: {
    position: "absolute",
    top: 20,
    left: 0,
    backgroundColor: "#08796F",
    paddingHorizontal: 8,
    paddingVertical: 6,
  },

  offerText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 11,
  },

  dots: {
    position: "absolute",
    bottom: 15,
    alignSelf: "center",
    flexDirection: "row",
    gap: 7,
  },

  activeDot: {
    width: 20,
    height: 5,
    borderRadius: 5,
    backgroundColor: "#AAA",
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#999",
  },

  content: {
    padding: 16,
  },

  launch: {
    color: "#B86D47",
    fontWeight: "600",
    fontSize: 13,
  },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  title: {
    flex: 1,
    fontSize: 21,
    fontWeight: "700",
    lineHeight: 28,
  },

  icons: {
    flexDirection: "row",
    gap: 12,
    marginLeft: 10,
  },

  description: {
    marginTop: 10,
    color: "#666",
    fontSize: 14,
  },

  price: {
    marginTop: 15,
    fontSize: 24,
    fontWeight: "bold",
  },

  tax: {
    color: "#777",
    marginTop: 2,
    fontSize: 12,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    gap: 10,
  },

  rating: {
    backgroundColor: "#087F91",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 3,
  },

  ratingText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  reviews: {
    color: "#333",
    textDecorationLine: "underline",
  },

  offerTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 28,
  },

  offerCards: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
  },

  offerCard: {
    height: 55,
    flex: 1,
    borderTopWidth: 5,
    borderTopColor: "#0796A0",
    backgroundColor: "#FAFAFA",
    justifyContent: "center",
    alignItems: "center",
  },

  offerCardText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#555",
  },

  bottom: {
    minHeight: 78,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },

  bottomPrice: {
    fontSize: 21,
    fontWeight: "600",
  },

  bottomQuantity: {
    fontSize: 11,
    color: "#777",
    marginTop: 2,
  },

  addButton: {
    backgroundColor: "#F5B900",
    width: 230,
    height: 52,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },

  addButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },

  quantityContainer: {
    width: 230,
    height: 52,
    backgroundColor: "#F5B900",
    borderRadius: 7,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  quantityButton: {
    width: 65,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },

  quantityButtonText: {
    fontSize: 28,
    fontWeight: "600",
    color: "#111",
  },

  quantityValue: {
    flex: 1,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },

  quantityText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },
});

export default ProductDetailsScreen;

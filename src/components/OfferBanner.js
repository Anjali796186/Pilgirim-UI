import React from "react";
import { View, Image, Text, TouchableOpacity, StyleSheet } from "react-native";

const OfferBanner = () => {
  return (
    <View style={styles.container}>
      {/* Banner Image */}
      <Image
        source={require("../../assets/images/leaf.jpg")}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Banner Content */}
      <View style={styles.content}>
        {/* SALE */}
        <View style={styles.sale}>
          <Text style={styles.saleText}>FREEDOM</Text>
          <Text style={styles.saleText}>SALE</Text>
        </View>

        {/* Offer */}
        <Text style={styles.offer}>Buy Any 3</Text>

        <Text style={styles.price}>@₹879</Text>

        {/* Free Bag */}
        <Text style={styles.small}>+ FREE VANITY BAG Worth ₹699</Text>

        {/* Coupon */}
        <View style={styles.codeContainer}>
          <Text style={styles.code}>USE CODE: FREE879</Text>
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => console.log("SHOP NOW clicked")}
        >
          <Text style={styles.buttonText}>SHOP NOW →</Text>
        </TouchableOpacity>
        <Image src="" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 300,
    marginTop: 5,
    marginHorizontal: 10,
    borderRadius: 10,
    overflow: "hidden",
    position: "relative",
    // backgroundColor: "#DDF5FA",
    alignItems: "center",
  },

  image: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  content: {
    padding: 18,
  },

  sale: {
    backgroundColor: "#F7941D",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 2,
  },

  saleText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
    lineHeight: 17,
  },

  offer: {
    marginTop: 12,
    fontSize: 28,
    color: "#086B78",
    fontWeight: "bold",
  },

  price: {
    fontSize: 28,
    color: "#086B78",
    fontWeight: "bold",
  },

  small: {
    fontSize: 11,
    color: "#555555",
    marginTop: 5,
  },

  codeContainer: {
    marginTop: 10,
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    paddingHorizontal: 7,
    paddingVertical: 5,
  },

  code: {
    fontSize: 11,
    color: "#333333",
    fontWeight: "600",
  },

  button: {
    backgroundColor: "#F9B900",
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    alignSelf: "flex-start",
    borderRadius: 5,
  },

  buttonText: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#222222",
  },
});

export default OfferBanner;

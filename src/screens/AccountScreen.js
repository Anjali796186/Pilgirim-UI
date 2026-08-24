import React from "react";

import { View, Text, StyleSheet } from "react-native";

const AccountScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Account</Text>

      <View style={styles.card}>
        <Text style={styles.text}>Login / Register</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>My Orders</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>Wishlist</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>Help & Support</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#FFFFFF",
  },

  title: {
    fontSize: 25,
    fontWeight: "700",
    marginBottom: 20,
  },

  card: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  text: {
    fontSize: 16,
  },
});

export default AccountScreen;

import React from "react";

import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../theme/colors";

const SearchBar = ({ value = "", onChangeText, onPress, editable = false }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.container}
    >
      <Ionicons name="search-outline" size={22} color="#666" />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search for moisturizer"
        placeholderTextColor="#777"
        style={styles.input}
        editable={editable}
        pointerEvents="none"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 45,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 7,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
  },

  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: COLORS.text,
  },
});

export default SearchBar;

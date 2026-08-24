import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { popularSearches } from "../data/searches";

const SearchScreen = ({ navigation }) => {
  const [search, setSearch] = useState("");

  const searchProduct = (text) => {
    setSearch(text);

    if (text.length > 0) {
      navigation.navigate("ProductList", {
        search: text,
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={25} color="#111" />
        </TouchableOpacity>

        <TextInput
          autoFocus
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={() => {
            if (search.trim()) {
              navigation.navigate("ProductList", {
                search,
              });
            }
          }}
          placeholder="What are you looking for?"
          placeholderTextColor="#777"
          style={styles.input}
        />

        <Ionicons name="search-outline" size={23} color="#777" />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Popular Searches</Text>

        <View style={styles.tags}>
          {popularSearches.map((item) => (
            <TouchableOpacity
              key={item}
              style={styles.tag}
              onPress={() => searchProduct(item)}
            >
              <Text style={styles.tagText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  searchHeader: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  input: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
    fontSize: 16,
    color: "#222",
  },

  content: {
    padding: 18,
  },

  title: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 15,
  },

  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },

  tag: {
    borderWidth: 1,
    borderColor: "#74BFC2",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },

  tagText: {
    color: "#438C90",
    fontSize: 13,
  },
});

export default SearchScreen;

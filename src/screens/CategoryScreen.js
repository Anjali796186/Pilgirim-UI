import React from "react";

import { View, Text, FlatList, StyleSheet } from "react-native";

import CategoryCard from "../components/CategoryCard";
import { categories } from "../data/categories";

const CategoryScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categories</Text>

      <FlatList
        data={categories}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            onPress={() =>
              navigation.navigate("ProductList", {
                category: item.name,
              })
            }
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    padding: 16,
  },

  list: {
    paddingHorizontal: 16,
  },

  row: {
    justifyContent: "space-between",
  },
});

export default CategoryScreen;

import React from "react";

import { NavigationContainer } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TabNavigator from "./TabNavigator";

import SearchScreen from "../screens/SearchScreen";
import ProductListScreen from "../components/ProductListScreen";
import ProductDetailsScreen from "../components/ProductDetailsScreen";
import CartScreen from "../screens/CartScreen";
import { StatusBar } from "react-native";

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <StatusBar
        barStyle="light-content" // Options: 'default', 'light-content', 'dark-content'
        backgroundColor="#000" // Android only: matches your header background color
        translucent={false}
      />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Main" component={TabNavigator} />

        <Stack.Screen name="Search" component={SearchScreen} />

        <Stack.Screen name="ProductList" component={ProductListScreen} />

        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />

        <Stack.Screen name="Cart" component={CartScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

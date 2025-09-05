import { images } from "@/constants";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const CartButton = () => {
  const totalItems = 3;
  return (
    <TouchableOpacity
      className="cart-btn"
      onPress={() => console.log("Cart Button Pressed")}
    >
      <Image source={images.bag} className="size-5" resizeMode="contain" />
      {totalItems > 0 && (
        <View className="cart-badge flex-center">
          <Text className="small-bold text-white"> {totalItems}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default CartButton;

const styles = StyleSheet.create({});

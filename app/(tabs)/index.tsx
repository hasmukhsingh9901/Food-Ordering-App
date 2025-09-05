import Header from "@/components/Header";
import RenderedItems from "@/components/RenderedItems";
import { offers } from "@/constants";
import React from "react";
import {
  FlatList
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={offers}
        renderItem={({ item, index }) => {
          return RenderedItems({ item, index });
        }}
        contentContainerClassName="pb-28 px-5"
        keyExtractor={() => String(Math.random())}
        initialNumToRender={10}
        removeClippedSubviews
        maxToRenderPerBatch={10}
        windowSize={10}
        ListHeaderComponent={() => {
          return (
            <Header />
          )
        }}
      />
    </SafeAreaView>
  );
}

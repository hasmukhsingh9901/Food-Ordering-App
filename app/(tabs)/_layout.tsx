import { images } from "@/constants";
import { tabsNavigation } from "@/lib/consants";
import { configs } from "@/lib/env";
import { TabBarIconProps } from "@/type";
import cn from "clsx";
import { Redirect, Tabs } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";

const TabBarIcon = ({ icon, title, focused }: TabBarIconProps) => (
  <View className="tab-icon">
    <Image
      source={icon}
      className="size-7"
      resizeMode="contain"
      tintColor={focused ? "#FE8C00" : "#5D5F6D"}
    />
    <Text
      className={cn(
        "tab-icon-text",
        focused ? "text-primary" : "text-gray-100"
      )}
    >
      {title}
    </Text>
  </View>
);


const _Layout = () => {
  const isAuth = configs.bypassAuth === true;
  if (!isAuth) return <Redirect href="/sign-in" />;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          borderTopLeftRadius: 50,
          borderTopRightRadius: 50,
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
          marginHorizontal: 20,
          height: 80,
          position: "absolute",
          bottom: 40,
          backgroundColor: "white",
          shadowColor: "#1a1a1a",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5,
        },
      }}
    >
      {
        tabsNavigation.map((tab, index) => (
          <Tabs.Screen
            key={index}
            name={tab.name.toLowerCase()}
            options={{
              title: tab.title,
              tabBarIcon: ({ focused }) => <TabBarIcon title={tab.title} icon={tab.icon} focused={focused} />
            }}
          />
        ))
      }
    </Tabs>
  );
};

export default _Layout;

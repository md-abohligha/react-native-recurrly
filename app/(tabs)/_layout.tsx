import { tabs } from "@/constants/data";
import { Tabs } from "expo-router";
import { Image, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const tabBar = { height: 72, horizontalInset: 20, radius: 32, iconFrame: 48 };

const TabIcon = ({ focused, icon }: TabIconProps) => (
  <View
    style={{
      width: tabBar.iconFrame,
      height: tabBar.iconFrame,
      borderRadius: tabBar.iconFrame / 2,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: focused ? "#ea7a53" : "transparent",
    }}
  >
    <Image source={icon} resizeMode="contain" style={{ width: 24, height: 24 }} />
  </View>
);

const TabLayout = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: Math.max(insets.bottom, tabBar.horizontalInset),
          height: tabBar.height,
          marginHorizontal: tabBar.horizontalInset,
          borderRadius: tabBar.radius,
          backgroundColor: "#081126",
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarItemStyle: {
          paddingVertical: tabBar.height / 2 - tabBar.iconFrame / 1.6,
        },
        tabBarIconStyle: {
          width: tabBar.iconFrame,
          height: tabBar.iconFrame,
          alignItems: "center",
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} icon={tab.icon} />
            ),
          }}
        />
      ))}
      <Tabs.Screen name="subscriptions/[id]" options={{ href: null }} />
      <Tabs.Screen name="subscriptions/spotify" options={{ href: null }} />
    </Tabs>
  );
};

export default TabLayout;
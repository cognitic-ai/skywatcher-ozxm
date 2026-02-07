import { ThemeProvider } from "@/components/theme-provider";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs as WebTabs } from "expo-router/tabs";
import { NativeTabs } from "expo-router/unstable-native-tabs";
import { Platform, useWindowDimensions } from "react-native";

export default function Layout() {
  return (
    <ThemeProvider>
      <TabsLayout />
    </ThemeProvider>
  );
}

function TabsLayout() {
  if (process.env.EXPO_OS === "web") {
    return <WebTabsLayout />;
  } else {
    return <NativeTabsLayout />;
  }
}

function WebTabsLayout() {
  const { width } = useWindowDimensions();
  const isMd = width >= 768;
  const isLg = width >= 1024;

  return (
    <WebTabs
      screenOptions={{
        headerShown: false,
        ...(isMd
          ? {
              tabBarPosition: "left",
              tabBarVariant: "material",
              tabBarLabelPosition: isLg ? undefined : "below-icon",
            }
          : {
              tabBarPosition: "bottom",
            }),
      }}
    >
      <WebTabs.Screen
        name="index"
        options={{
          title: "Sky Tonight",
          tabBarIcon: (props) => <MaterialIcons {...props} name="nightlight-round" />,
        }}
      />
      <WebTabs.Screen
        name="planets"
        options={{
          title: "Planets",
          tabBarIcon: (props) => <MaterialIcons {...props} name="public" />,
        }}
      />
      <WebTabs.Screen
        name="moon"
        options={{
          title: "Moon",
          tabBarIcon: (props) => <MaterialIcons {...props} name="brightness-2" />,
        }}
      />
      <WebTabs.Screen
        name="observations"
        options={{
          title: "Log",
          tabBarIcon: (props) => <MaterialIcons {...props} name="book" />,
        }}
      />
      <WebTabs.Screen
        name="constellations"
        options={{
          title: "Stars",
          tabBarIcon: (props) => <MaterialIcons {...props} name="stars" />,
        }}
      />
    </WebTabs>
  );
}

function NativeTabsLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Sky Tonight</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: { default: "moon.stars", selected: "moon.stars.fill" } },
            default: {
              src: <NativeTabs.Trigger.VectorIcon family={MaterialIcons} name="nightlight-round" />,
            },
          })}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="planets">
        <NativeTabs.Trigger.Label>Planets</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: "globe" },
            default: {
              src: <NativeTabs.Trigger.VectorIcon family={MaterialIcons} name="public" />,
            },
          })}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="moon">
        <NativeTabs.Trigger.Label>Moon</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: "moon" },
            default: {
              src: <NativeTabs.Trigger.VectorIcon family={MaterialIcons} name="brightness-2" />,
            },
          })}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="observations">
        <NativeTabs.Trigger.Label>Log</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: "book" },
            default: {
              src: <NativeTabs.Trigger.VectorIcon family={MaterialIcons} name="book" />,
            },
          })}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="constellations">
        <NativeTabs.Trigger.Label>Stars</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: "sparkles" },
            default: {
              src: <NativeTabs.Trigger.VectorIcon family={MaterialIcons} name="stars" />,
            },
          })}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

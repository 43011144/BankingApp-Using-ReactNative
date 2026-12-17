import { Redirect, Tabs } from "expo-router";
import { Text, type TextStyle } from "react-native";
import { useAuth } from "../../context/AuthContext";

function TabGlyph({ label, color }: { label: string; color: TextStyle["color"] }) {
  return <Text style={{ color, fontSize: 18, fontWeight: "700" }}>{label}</Text>;
}

export default function TabLayout() {
  const { email } = useAuth();

  if (!email) {
    return <Redirect href="/" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#087D72",
        tabBarInactiveTintColor: "#87949D",
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E1E9E7",
          height: 62,
          paddingBottom: 7,
          paddingTop: 5,
        },
      }}
    >
      <Tabs.Screen
        name="Dashboard"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <TabGlyph color={color} label="⌂" />,
        }}
      />
      <Tabs.Screen
        name="Cards"
        options={{
          title: "Cards",
          tabBarIcon: ({ color }) => <TabGlyph color={color} label="▣" />,
        }}
      />
      <Tabs.Screen
        name="Activity"
        options={{
          title: "Activity",
          tabBarIcon: ({ color }) => <TabGlyph color={color} label="↕" />,
        }}
      />
      <Tabs.Screen
        name="Profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <TabGlyph color={color} label="●" />,
        }}
      />
    </Tabs>
  );
}

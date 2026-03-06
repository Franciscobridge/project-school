import { MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { TouchableOpacity, View } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#131313",
          borderBottomWidth: 1,
          borderBottomColor: "#1f1f1f",
        },

        headerTintColor: "#fff",

        headerTitleStyle: {
          fontWeight: "bold",
        },

        headerRight: () => (
          <TouchableOpacity className="relative w-10 h-10 rounded-xl bg-surface/80 border border-white/[0.07] items-center justify-center mr-4">
            <MaterialIcons
              name="notifications-none"
              size={20}
              color="#ffffff"
            />
            <View className="absolute top-2 right-3 w-2 h-2 bg-[#E8252A] rounded-full" />
          </TouchableOpacity>
        ),

        tabBarStyle: {
          backgroundColor: "#0f0f0f",
          borderTopWidth: 1,
          borderTopColor: "#1f1f1f",
          height: 80,
          paddingBottom: 8,
          paddingTop: 5,
        },

        tabBarActiveTintColor: "#ff2d2d",
        tabBarInactiveTintColor: "#6b7a90",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Painel",
          headerTitle: "Painel Central",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="grid-view" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "Histórico",
          headerTitle: "Histórico",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="analytics" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="recharge"
        options={{
          title: "",
          headerTitle: "Recarga",
          tabBarIcon: () => (
            <View
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: "#ff2d2d",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 30,
              }}
            >
              <MaterialIcons name="add" size={30} color="#fff" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="invoices"
        options={{
          title: "Faturas",
          headerTitle: "Faturas",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="receipt-long" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="setting"
        options={{
          title: "Configurações",
          headerTitle: "Configurações",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="settings" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

// app/(tabs)/_layout.js
import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown:false, tabBarActiveTintColor:"#1d4ed8" }}>
      <Tabs.Screen name="index"    options={{ title:"Inicio",   tabBarIcon:({color})=> <Feather name="home" size={22} color={color}/> }} />
      <Tabs.Screen name="aporte"   options={{ title:"Aporte",   tabBarIcon:({color})=> <Feather name="dollar-sign" size={22} color={color}/> }} />
      <Tabs.Screen name="prestamo" options={{ title:"Préstamo", tabBarIcon:({color})=> <Feather name="credit-card" size={22} color={color}/> }} />
    </Tabs>
  );
}

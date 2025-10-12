// app/(tabs)/index.js
import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const TXS = [
  { id: "1", title: "Contribución", amount: "+$500,00", date: "24 de mar." },
  { id: "2", title: "Retiro",        amount: "-$200,00", date: "16 de mar." },
  { id: "3", title: "Contribución",  amount: "+$300,00", date: "08 de mar." },
];

function ProgressBar({ value = 0.62 }) {
  return (
    <View style={{ height: 10, backgroundColor: "#e5eef9", borderRadius: 999 }}>
      <View
        style={{
          height: 10,
          width: `${Math.max(0, Math.min(1, value)) * 100}%`,
          backgroundColor: "#22c55e",
          borderRadius: 999,
        }}
      />
    </View>
  );
}

export default function Home() {
  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom: 28 }}>
      <View style={s.headerRow}>
        <Text style={s.badge}>FAP</Text>
      </View>

      <Text style={s.greet}>Hola, Juan</Text>

      <View style={s.card}>
        <Text style={s.cardTitle}>Balance de ahorros</Text>
        <Text style={s.balance}>$12.560,00</Text>
        <View style={{ marginTop: 10 }}>
          <ProgressBar value={0.62} />
        </View>
      </View>

      {/* Acciones rápidas */}
      <View style={s.actions}>
        <Link href="/aporte" asChild>
          <TouchableOpacity style={s.actionBtn}>
            <Feather name="download" size={18} color="#1d4ed8" />
            <Text style={s.actionText}>Ahorrar</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/prestamo" asChild>
          <TouchableOpacity style={s.actionBtn}>
            <Feather name="credit-card" size={18} color="#1d4ed8" />
            <Text style={s.actionText}>Solicitar préstamo</Text>
          </TouchableOpacity>
        </Link>
        <TouchableOpacity style={s.actionBtn}>
          <Feather name="calendar" size={18} color="#1d4ed8" />
          <Text style={s.actionText}>Reuniones</Text>
        </TouchableOpacity>
      </View>

      {/* Transacciones */}
      <Text style={s.sectionTitle}>Transacciones recientes</Text>
      <View style={s.listCard}>
        <FlatList
          data={TXS}
          keyExtractor={(i) => i.id}
          ItemSeparatorComponent={() => <View style={s.sep} />}
          renderItem={({ item }) => (
            <View style={s.row}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <View style={s.dot(item.amount.startsWith("+"))} />
                <Text style={s.rowTitle}>{item.title}</Text>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={[s.rowAmt, item.amount.startsWith("+") ? s.pos : s.neg]}>
                  {item.amount}
                </Text>
                <Text style={s.rowDate}>{item.date}</Text>
              </View>
            </View>
          )}
        />
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 18, paddingTop: 54 },
  headerRow: { flexDirection: "row", justifyContent: "flex-end" },
  badge: { backgroundColor: "#1d4ed8", color: "#fff", paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, fontWeight: "800" },
  greet: { fontSize: 28, fontWeight: "800", marginTop: 10 },
  card: { marginTop: 16, backgroundColor: "#1d4ed8", borderRadius: 16, padding: 16, shadowColor: "#0b203a", shadowOpacity: 0.15, shadowRadius: 12, elevation: 3 },
  cardTitle: { color: "#dbeafe", fontWeight: "600" },
  balance: { color: "#fff", fontSize: 30, fontWeight: "900", marginTop: 4 },
  actions: { flexDirection: "row", gap: 12, marginTop: 14, justifyContent: "space-between" },
  actionBtn: { flex: 1, backgroundColor: "#f5f8ff", borderRadius: 14, paddingVertical: 14, alignItems: "center", gap: 8, borderWidth: 1, borderColor: "#e6eefb" },
  actionText: { fontWeight: "700", color: "#0b203a" },
  sectionTitle: { marginTop: 20, fontWeight: "800", fontSize: 16 },
  listCard: { marginTop: 10, backgroundColor: "#fff", borderRadius: 14, borderWidth: 1, borderColor: "#e6eef7" },
  sep: { height: 1, backgroundColor: "#eef2f7" },
  row: { padding: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  dot: (pos) => ({ width: 10, height: 10, borderRadius: 999, backgroundColor: pos ? "#22c55e" : "#334155" }),
  rowTitle: { fontWeight: "700" },
  rowAmt: { fontWeight: "800" },
  pos: { color: "#16a34a" }, neg: { color: "#ef4444" },
  rowDate: { color: "#6b7280", fontSize: 12 },
});

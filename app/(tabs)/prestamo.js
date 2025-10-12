// app/(tabs)/prestamo.js
import { Feather } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Prestamo() {
  const [monto, setMonto] = useState(10000);
  const [plazo, setPlazo] = useState(12); // meses
  const tasa = 0.02; // 2%

  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom: 28 }}>
      <Text style={s.topTitle}>Solicitar Préstamo</Text>

      <View style={s.card}>
        <Text style={s.lbl}>Monto</Text>
        <View style={s.montoRow}>
          <Slider
            style={{ flex: 1 }}
            minimumValue={1000}
            maximumValue={20000}
            step={100}
            minimumTrackTintColor="#2563eb"
            maximumTrackTintColor="#e5eef9"
            thumbTintColor={Platform.OS === "android" ? "#2563eb" : undefined}
            value={monto}
            onValueChange={setMonto}
          />
          <Text style={s.monto}>${monto.toLocaleString("es-CO")}</Text>
        </View>

        <Text style={[s.lbl, { marginTop: 10 }]}>Plazo</Text>
        <TouchableOpacity style={s.select}>
          <Text style={{ fontWeight: "700" }}>{plazo} meses</Text>
          <Feather name="chevron-right" size={18} />
        </TouchableOpacity>

        <View style={{ marginTop: 12, gap: 6 }}>
          <View style={s.kv}><Text style={s.k}>Tasa de interés</Text><Text style={s.v}>2%</Text></View>
          <View style={s.kv}><Text style={s.k}>Estado</Text><Text style={[s.v, { color: "#16a34a", fontWeight: "800" }]}>Aprobado</Text></View>
        </View>

        <Text style={[s.lbl, { marginTop: 12 }]}>Documentos requeridos</Text>
        <View style={s.docsRow}>
          <TouchableOpacity style={s.docBox}><Feather name="camera" size={22} color="#1d4ed8" /></TouchableOpacity>
          <TouchableOpacity style={s.docBox}><Feather name="camera" size={22} color="#1d4ed8" /></TouchableOpacity>
        </View>

        <TouchableOpacity style={s.cta}>
          <Text style={s.ctaText}>Continuar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 54, paddingHorizontal: 16 },
  topTitle: { fontSize: 20, fontWeight: "800", marginBottom: 12 },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "#e6eef7" },
  lbl: { fontWeight: "800" },
  montoRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 6 },
  monto: { fontWeight: "900" },
  select: {
    marginTop: 6, height: 44, borderWidth: 1, borderColor: "#dbe6f6", borderRadius: 12,
    paddingHorizontal: 12, alignItems: "center", flexDirection: "row", justifyContent: "space-between"
  },
  kv: { flexDirection: "row", justifyContent: "space-between" },
  k: { color: "#64748b" }, v: { fontWeight: "700" },
  docsRow: { flexDirection: "row", gap: 10, marginTop: 6 },
  docBox: {
    width: 64, height: 64, borderRadius: 12, borderWidth: 1, borderColor: "#dbe6f6",
    alignItems: "center", justifyContent: "center", backgroundColor: "#f5f8ff"
  },
  cta: {
    marginTop: 14, backgroundColor: "#2563eb", height: 48, borderRadius: 12,
    alignItems: "center", justifyContent: "center"
  },
  ctaText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});

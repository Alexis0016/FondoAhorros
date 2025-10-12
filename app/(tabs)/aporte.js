// app/(tabs)/aporte.js
import { Feather } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as ImagePicker from "expo-image-picker";
import { useRef, useState } from "react";
import { Image, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Signature from "react-native-signature-canvas";

export default function Aporte() {
  const [monto, setMonto] = useState("");
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [modo, setModo] = useState("unico"); // "unico" | "mensual"
  const [firma, setFirma] = useState(null);
  const [doc, setDoc] = useState(null);
  const signRef = useRef(null);

  const onPickDoc = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!res.canceled) setDoc(res.assets[0].uri);
  };

  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom: 28 }}>
      <Text style={s.topTitle}>Aporte</Text>

      <View style={s.card}>
        <Text style={s.lbl}>Monto</Text>
        <View style={s.inputRow}>
          <Text style={s.prefix}>$</Text>
          <TextInput
            style={s.input}
            value={monto}
            onChangeText={setMonto}
            inputMode="decimal"
            placeholder="0,00"
          />
        </View>

        <Text style={[s.lbl, { marginTop: 14 }]}>Fecha</Text>
        <TouchableOpacity style={s.dateBtn} onPress={() => setShowPicker(true)}>
          <Text style={{ fontWeight: "700" }}>{date.toLocaleDateString("es-ES")}</Text>
          <Feather name="chevron-right" size={18} />
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={date}
            onChange={(e, d) => {
              setShowPicker(Platform.OS === "ios");
              if (d) setDate(d);
            }}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
          />
        )}

        {/* Modo ahorro */}
        <View style={{ marginTop: 14, gap: 10 }}>
          <TouchableOpacity style={s.radio} onPress={() => setModo("unico")}>
            <View style={[s.circle, modo === "unico" && s.circleOn]} />
            <Text>Ahorro único</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.radio} onPress={() => setModo("mensual")}>
            <View style={[s.circle, modo === "mensual" && s.circleOn]} />
            <Text>Ahorro automático mensual</Text>
          </TouchableOpacity>
        </View>

        {/* Firma */}
        <Text style={[s.lbl, { marginTop: 14 }]}>Firma digital</Text>
        <View style={s.signBox}>
          <Signature
            ref={signRef}
            onOK={(sig) => setFirma(sig)}
            onEmpty={() => {}}
            descriptionText=""
            webStyle=".m-signature-pad--footer {display:none;}"
            backgroundColor="#fff"
            penColor="#1d4ed8"
          />
        </View>

        {/* Documentos */}
        <TouchableOpacity style={s.camBtn} onPress={onPickDoc}>
          <Feather name="camera" size={20} color="#1d4ed8" />
        </TouchableOpacity>
        {doc && <Image source={{ uri: doc }} style={{ width: 80, height: 80, borderRadius: 8, marginTop: 8 }} />}

        <TouchableOpacity style={s.saveBtn}>
          <Text style={s.saveText}>Guardar</Text>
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
  inputRow: {
    marginTop: 6, flexDirection: "row", alignItems: "center",
    borderWidth: 1, borderColor: "#dbe6f6", borderRadius: 12, paddingHorizontal: 12
  },
  prefix: { color: "#64748b", fontWeight: "800", marginRight: 6 },
  input: { flex: 1, height: 44, fontSize: 16 },
  dateBtn: {
    marginTop: 6, height: 44, borderWidth: 1, borderColor: "#dbe6f6",
    borderRadius: 12, paddingHorizontal: 12, alignItems: "center",
    flexDirection: "row", justifyContent: "space-between"
  },
  radio: { flexDirection: "row", alignItems: "center", gap: 10 },
  circle: { width: 18, height: 18, borderRadius: 999, borderWidth: 2, borderColor: "#cbd5e1" },
  circleOn: { backgroundColor: "#1d4ed8", borderColor: "#1d4ed8" },
  signBox: { height: 130, borderWidth: 1, borderColor: "#dbe6f6", borderRadius: 12, overflow: "hidden", marginTop: 6 },
  camBtn: {
    marginTop: 14, height: 44, borderRadius: 12, borderWidth: 1, borderColor: "#dbe6f6",
    alignItems: "center", justifyContent: "center", alignSelf: "flex-start",
    paddingHorizontal: 18, backgroundColor: "#f5f8ff"
  },
  saveBtn: {
    marginTop: 12, backgroundColor: "#2563eb", height: 48, borderRadius: 12,
    alignItems: "center", justifyContent: "center"
  },
  saveText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});

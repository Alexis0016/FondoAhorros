import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const onRegister = () => {
    // TODO: registrar; si OK:
    router.replace("/(tabs)/index"); // ✅ ir a la pantalla Inicio dentro de tabs
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>Crear cuenta</Text>

      <Text style={s.label}>Nombre</Text>
      <View style={s.inputRow}>
        <Feather name="user" size={18} color="#64748b" />
        <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Tu nombre" />
      </View>

      <Text style={[s.label, { marginTop: 10 }]}>Correo</Text>
      <View style={s.inputRow}>
        <Feather name="mail" size={18} color="#64748b" />
        <TextInput
          style={s.input}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          placeholder="tu@correo.com"
        />
      </View>

      <Text style={[s.label, { marginTop: 10 }]}>Contraseña</Text>
      <View style={s.inputRow}>
        <Feather name="lock" size={18} color="#64748b" />
        <TextInput style={s.input} secureTextEntry value={pass} onChangeText={setPass} placeholder="********" />
      </View>

      <TouchableOpacity style={s.primary} onPress={onRegister}>
        <Text style={s.primaryTxt}>Registrarme</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "900", marginBottom: 12 },
  label: { fontWeight: "800" },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#dbe6f6",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginTop: 6
  },
  input: { flex: 1, height: 44 },
  primary: {
    marginTop: 16,
    backgroundColor: "#2563eb",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center"
  },
  primaryTxt: { color: "#fff", fontWeight: "800" }
});

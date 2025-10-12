// app/(auth)/login.js
import { Feather } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);

  const onLogin = () => {
    // TODO: valida / llama a backend. Si OK:
    router.replace("/(tabs)");
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>Iniciar sesión</Text>

      <Text style={s.label}>Correo</Text>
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

      <Text style={[s.label,{marginTop:10}]}>Contraseña</Text>
      <View style={s.inputRow}>
        <Feather name="lock" size={18} color="#64748b" />
        <TextInput
          style={s.input}
          secureTextEntry={!show}
          value={pass}
          onChangeText={setPass}
          placeholder="********"
        />
        <TouchableOpacity onPress={()=>setShow(v=>!v)}><Feather name={show?"eye-off":"eye"} size={18} color="#64748b"/></TouchableOpacity>
      </View>

      <TouchableOpacity style={s.primary} onPress={onLogin}>
        <Text style={s.primaryTxt}>Entrar</Text>
      </TouchableOpacity>

      <Text style={s.muted}>¿No tienes cuenta?{" "}
        <Link href="/(auth)/register" style={{color:"#1d4ed8",fontWeight:"800"}}>Regístrate</Link>
      </Text>
    </View>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:"#fff",padding:20,justifyContent:"center"},
  title:{fontSize:24,fontWeight:"900",marginBottom:12},
  label:{fontWeight:"800"},
  inputRow:{flexDirection:"row",alignItems:"center",gap:8,borderWidth:1,borderColor:"#dbe6f6",borderRadius:12,paddingHorizontal:12,marginTop:6},
  input:{flex:1,height:44},
  primary:{marginTop:16,backgroundColor:"#2563eb",height:48,borderRadius:12,alignItems:"center",justifyContent:"center"},
  primaryTxt:{color:"#fff",fontWeight:"800"},
  muted:{textAlign:"center",marginTop:12,color:"#64748b"}
});

// app/(auth)/welcome.js
import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Welcome() {
  return (
    <View style={s.container}>
      <View style={s.logo}><Text style={s.logoTxt}>FAP</Text></View>
      <Text style={s.title}>Ahorros Digitales y{"\n"}Préstamos Ágiles</Text>
      <Text style={s.sub}>Gestiona tus aportes, préstamos y reuniones desde una sola app.</Text>

      <Link href="/(auth)/login" asChild>
        <TouchableOpacity style={s.primary}><Text style={s.primaryTxt}>Iniciar sesión</Text></TouchableOpacity>
      </Link>

      <Link href="/(auth)/register" asChild>
        <TouchableOpacity style={s.secondary}><Text style={s.secondaryTxt}>Crear cuenta</Text></TouchableOpacity>
      </Link>
    </View>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:"#fff",justifyContent:"center",alignItems:"center",padding:24},
  logo:{width:72,height:72,borderRadius:20,backgroundColor:"#1d4ed8",alignItems:"center",justifyContent:"center",marginBottom:12},
  logoTxt:{color:"#fff",fontWeight:"900",fontSize:20,letterSpacing:.5},
  title:{fontSize:26,fontWeight:"900",textAlign:"center"},
  sub:{color:"#475569",textAlign:"center",marginTop:8},
  primary:{marginTop:20,backgroundColor:"#2563eb",paddingVertical:12,paddingHorizontal:22,borderRadius:12,width:"100%",alignItems:"center"},
  primaryTxt:{color:"#fff",fontWeight:"800"},
  secondary:{marginTop:10,borderWidth:1,borderColor:"#d1d5db",paddingVertical:12,borderRadius:12,width:"100%",alignItems:"center"},
  secondaryTxt:{fontWeight:"800",color:"#0b203a"}
});

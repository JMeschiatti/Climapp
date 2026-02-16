import { StyleSheet, Image, Text, TouchableOpacity } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import MaterialIcon from "@expo/vector-icons/MaterialIcons"
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter()

  return (
    <LinearGradient colors={["#00457d", "#05051f"]} style={style.container}>
      <Image source={require("../assets/images/Logo.png")} />
      <Image source={require("../assets/images/weather.png")} />
      <Text style={style.title}>Boas-vindas</Text>

      <TouchableOpacity
        onPress={() => {
          router.push("/cities")
        }}
        style={style.button}>
        <Text style={style.buttonTitle}>Entrar</Text>
        <MaterialIcon name="arrow-forward" size={24} color={"#01080E"} />
      </TouchableOpacity>
    </LinearGradient>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
    paddingVertical: 79,
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 25,
    color: "#fff",
    fontFamily: "Montserrat_400Regular",
  },
  button: {
    width: "100%",
    height: 40,
    backgroundColor: "#7693ff",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 32,
    flexDirection: "row",
    gap: 8,
  },
  buttonTitle: {
    fontSize: 20,
    fontWeight: 600,
    color: "#01080e",
    fontFamily: "Montserrat_600SemiBold",
  }
})
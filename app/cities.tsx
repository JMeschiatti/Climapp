import { StyleSheet, View, Text, Image, ScrollView, TextInput, TouchableOpacity } from "react-native"
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import citiesData from "../data/cities.json"
import { useRouter } from "expo-router";

const Cities = () => {
    const router = useRouter();
    const [search, setSearch] = useState("")
    const [filteredCities, setFilteredCities] = useState(citiesData)

    useEffect(() => {
        const newFilteredCities = citiesData.filter(city =>
            city.city.toLowerCase().includes(search.toLowerCase())
        );

        setFilteredCities(newFilteredCities);
    }, [search])

    return (
        <LinearGradient colors={["#00457d", "#05051f"]} style={style.container}>
            <View style={style.inputContainer}>
                <TextInput
                    placeholder="Digite sua cidade"
                    placeholderTextColor={"#fff"}
                    style={style.input}
                    value={search}
                    onChangeText={(value) => setSearch(value)}
                />
                <MaterialIcons name="search" size={18} color={"#eaeaea"} />
            </View>

            <ScrollView>
                <View style={style.scrollList}>
                    {filteredCities.map((city) => (
                        <TouchableOpacity
                            onPress={() => {
                                router.push(`/${city.city}`)
                            }}
                            key={city.city}
                            style={style.listItem}
                        >
                            <Image style={style.cityImage} source={require("../assets/images/Vector.png")} />
                            <Text style={style.cityName} >{city.city.replace(",", " - ")}</Text>
                            <Text style={style.cityTemp} >{city.temp}°</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </LinearGradient>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        gap: 20,
        paddingTop: 55,
        paddingVertical: 55,
        paddingHorizontal: 16,
    },
    scrollList: {
        gap: 16,
    },
    listItem: {
        height: 60,
        width: "100%",
        backgroundColor: "rgba(255, 255, 255, .15)",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderRadius: 16, paddingHorizontal: 16,
    },
    cityName: {
        color: "#fff",
        fontSize: 16,
        fontFamily: "Montserrat_500Medium"
    },
    cityTemp: {
        color: "#fff",
        fontSize: 25,
        fontFamily: "Montserrat_700Bold",
    },
    cityImage: {
        width: 27,
        height: 24.
    },
    inputContainer: {
        height: 50,
        width: "100%",
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        display: "flex",
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 16, borderRadius: 25,
    },
    input: {
        color: "#fff",
        fontFamily: "Montserrat_500Medium",
    }
})

export default Cities;
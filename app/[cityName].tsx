import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

/* =======================
   Tipagens
======================= */

type Forecast = {
    min: number;
    max: number;
};

type City = {
    city: string;
    date: string;
    temp: number;
    description: string;
    humidity: number;
    forecast: Forecast[];
};

/* =======================
   Componente
======================= */

const CityDetails = () => {
    const router = useRouter()
    const searchParams = useLocalSearchParams<{ cityName: string }>();
    const [cityDetails, setCityDetails] = useState<City | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(
                    "https://climapp-api.vercel.app/api"
                );

                const responseJSON: City[] = await response.json();

                const city = responseJSON.find(
                    (cityData) => cityData.city === searchParams.cityName
                );

                setCityDetails(city || null);
            } catch (e) {
                console.log(e);
            }
        };

        fetchData();
    }, [searchParams.cityName]);

    return (
        <LinearGradient colors={["#00457d", "#05051f"]} style={style.container}>
            <View>
                <TouchableOpacity onPress={() => { router.back() }} style={style.headerIcon}>
                    <MaterialIcons name="chevron-left" size={24} color={"#fff"} />
                </TouchableOpacity>

                <Text style={style.headerTitle}>
                    {cityDetails?.city.replace(",", " - ") ?? "Carregando..."}
                </Text>
            </View>

            <View style={style.card}>
                <View style={style.cardHeader}>
                    <Text style={style.cardHeaderTitle}>Hoje</Text>
                    <Text style={style.cardHeaderTitle}>
                        {cityDetails?.date ?? "--"}
                    </Text>
                </View>

                <View style={style.cardBox}>
                    <Image
                        source={require("../assets/images/Vector.png")}
                        style={style.cardImage}
                    />

                    <View>
                        <Text style={style.cardTemperature}>
                            {cityDetails?.temp ?? "--"}°
                        </Text>

                        <Text style={style.cardDescription}>
                            {cityDetails?.description ?? "--"}
                        </Text>
                    </View>
                </View>

                <View style={style.rowBox}>
                    <View style={style.row}>
                        <Image
                            source={require("../assets/icons/humidity.png")}
                        />

                        <Text style={style.rowTitle}>Humidity:</Text>

                        <Text style={style.rowValue}>
                            {cityDetails?.humidity ?? "--"}%
                        </Text>
                    </View>

                    <View style={style.row}>
                        <Image
                            source={require("../assets/icons/temperature.png")}
                        />

                        <Text style={style.rowTitle}>Min/Max:</Text>

                        <Text style={style.rowValue}>
                            {cityDetails?.forecast?.[0]?.min ?? "--"}/
                            {cityDetails?.forecast?.[0]?.max ?? "--"}
                        </Text>
                    </View>
                </View>
            </View>

            <View>
                <Text style={style.titleDays}>Próximos dias</Text>
                <View style={style.cards}>
                    <View style={style.cardsDays}>
                        <View style={style.aligItemsCard}>
                            <Text style={style.date}>Amanhã</Text>
                            <Text style={style.date}>{cityDetails?.forecast?.[1]?.date ?? "--"}</Text>
                        </View>
                        <Image source={require("../assets/images/Vector.png")} />
                        <Text style={style.cardMinMax}>
                            {cityDetails?.forecast?.[1]?.min ?? "--"}/
                            {cityDetails?.forecast?.[1]?.max ?? "--"}°
                        </Text>
                    </View>
                    <View style={style.cardsDays}>
                        <View style={style.aligItemsCard}>
                            <Text style={style.date}>Amanhã</Text>
                            <Text style={style.date}>{cityDetails?.forecast?.[2]?.date ?? "--"}</Text>
                        </View>
                        <Image source={require("../assets/images/Vector.png")} />
                        <Text style={style.cardMinMax}>
                            {cityDetails?.forecast?.[2]?.min ?? "--"}/
                            {cityDetails?.forecast?.[2]?.max ?? "--"}°
                        </Text>
                    </View>
                    <View style={style.cardsDays}>
                        <View style={style.aligItemsCard}>
                            <Text style={style.date}>Amanhã</Text>
                            <Text style={style.date}>{cityDetails?.forecast?.[3]?.date ?? "--"}</Text>
                        </View>
                        <Image source={require("../assets/images/Vector.png")} />
                        <Text style={style.cardMinMax}>
                            {cityDetails?.forecast?.[3]?.min ?? "--"}/
                            {cityDetails?.forecast?.[3]?.max ?? "--"}°
                        </Text>
                    </View>
                </View>
            </View>

        </LinearGradient>
    );
};

/* =======================
   Styles
======================= */

const style = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 60,
        paddingHorizontal: 16,
        gap: 20,
    },
    headerContainer: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
    },
    headerTitle: {
        color: "#fff",
        fontSize: 20,
        fontFamily: "Montserrat_600SemiBold",
        textAlign: "center",
    },
    card: {
        width: "100%",
        borderRadius: 24,
        backgroundColor: "#4463D5",
        padding: 16,
        gap: 24,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    cardHeaderTitle: {
        color: "#fff",
        fontSize: 16,
        fontFamily: "Montserrat_600SemiBold",
    },
    headerIcon: {
        position: "absolute",
        left: 0, zIndex: 10,
    },
    cardImage: {
        width: 72,
        height: 72,
    },
    cardTemperature: {
        color: "#fff",
        fontSize: 43,
        fontFamily: "Montserrat_700Bold",
        textAlign: "center",
    },
    cardDescription: {
        color: "#fff",
        fontSize: 13,
        fontFamily: "Montserrat_400Regular",
        textAlign: "center",
    },
    cardBox: {
        alignItems: "center",
        justifyContent: "center",
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    rowTitle: {
        color: "#fff",
        fontSize: 16,
        fontFamily: "Montserrat_600SemiBold",
    },
    rowValue: {
        color: "#fff",
        fontSize: 16,
        fontFamily: "Montserrat_400Regular",
        marginLeft: "auto",
    },
    rowBox: {
        gap: 8,
    },
    titleDays: {
        color: "#fff",
        textAlign: "center",
        fontSize: 17,
        fontFamily: "Montserrat_700Bold",
    },
    cards: {
        height: 200,
        width: "100%",
        display: "flex",
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    cardsDays: {
        width: "30%",
        height: "80%",
        borderRadius: 20, gap: 10,
        display: "flex", alignItems: "center",
        padding: 12, backgroundColor: "#ffffff25",
    },
    aligItemsCard: {
        display: "flex",
        alignItems: "center",
    },
    date: {
        color: "#fff",
        alignItems: "center",
        fontFamily: "Montserrat_400Regular",
    },
    cardMinMax: {
        color: "#fff",
        fontSize: 20,
        alignItems: "center",
        fontFamily: "Montserrat_500Medium",
    }
});

export default CityDetails;

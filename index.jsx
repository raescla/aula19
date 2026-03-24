import {Link, useRouter} from "expo-router" // minusculo função
import { StyleSheet, View, Text, Touchable, TouchableOpacity } from "react-native";

export default function App() {
    const router = useRouter();

    function irExplorer() {
        router.push("/explorer");
    }

return (
        <View style={styles.container}>
            <Text style={styles.title}>Home</Text>
            <Text style={styles.subtitle}>Você está acessando a rota Home</Text>

            <Link href={"/explorer"}>
            <Text style={styles.link}>Ir para explorer</Text>
            </Link>


            <TouchableOpacity onPress={irExplorer}>
                <Text style={styles.link}>Ir para explorer</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 50,
    },
    title:{
        fontSize: 24,
        color: "#1f1f1f",
        fontWeight: "700"
    },

    subtitle:{
        fontSize: 18,
        color: "#1f1f1f",
        fontWeight: "300"
    },

    link:{
        // fontSize: 24,
        color: "#1287f5",
        fontWeight: "500"
    }
})


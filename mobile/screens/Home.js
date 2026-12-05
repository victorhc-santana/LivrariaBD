
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert
} from "react-native";

export default function Home({ navigation }) {

    return (
        <View style={styles.container}>

            <View style={styles.cabecalho}>

                <Text style={styles.titulo}>
                    Ingresso Acadêmico
                </Text>

                <Text style={styles.descricao}>
                    Organize sua preparação para o ensino superior.
                </Text>

            </View>

            <View style={styles.conteudo}>

                <Text style={styles.secao}>
                    FUNCIONALIDADES
                </Text>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate("Vestibulares")}
                >

                    <View style={styles.cardConteudo}>

                        <Text style={styles.cardTitulo}>
                            Vestibulares
                        </Text>

                        <Text style={styles.cardDescricao}>
                            Gerencie os vestibulares e suas leituras obrigatórias.
                        </Text>

                    </View>

                    <Text style={styles.seta}>›</Text>

                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => Alert.alert(
                        "Sobre o projeto",
                        "Aplicativo desenvolvido como Trabalho de Graduação da Fatec Zona Leste, voltado à centralização e ao apoio ao ingresso acadêmico."
                    )}
                >

                    <View style={styles.cardConteudo}>

                        <Text style={styles.cardTitulo}>
                            Sobre o projeto
                        </Text>

                        <Text style={styles.cardDescricao}>
                            Conheça a proposta do aplicativo.
                        </Text>

                    </View>

                    <Text style={styles.seta}>›</Text>

                </TouchableOpacity>

            </View>

            <View style={styles.rodape}>

                <Text style={styles.rodapeTexto}>
                    Trabalho de Graduação
                </Text>

                <Text style={styles.instituicao}>
                    Fatec Zona Leste
                </Text>

            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F1F5F9"
    },

    cabecalho: {
        backgroundColor: "#0F172A",
        paddingTop: 80,
        paddingBottom: 35,
        paddingHorizontal: 25
    },

    titulo: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#FFFFFF",
        marginBottom: 12
    },

    descricao: {
        fontSize: 16,
        color: "#CBD5E1",
        lineHeight: 23
    },

    conteudo: {
        flex: 1,
        padding: 20
    },

    secao: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#64748B",
        letterSpacing: 1,
        marginBottom: 15
    },

    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 20,
        marginBottom: 15,
        flexDirection: "row",
        alignItems: "center",
        elevation: 2
    },

    cardConteudo: {
        flex: 1
    },

    cardTitulo: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#0F172A",
        marginBottom: 6
    },

    cardDescricao: {
        fontSize: 14,
        color: "#64748B",
        lineHeight: 20
    },

    seta: {
        fontSize: 32,
        color: "#2563EB",
        marginLeft: 15
    },

    rodape: {
        padding: 30,
        alignItems: "center"
    },

    rodapeTexto: {
        fontSize: 13,
        color: "#94A3B8"
    },

    instituicao: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#64748B",
        marginTop: 5
    }

});

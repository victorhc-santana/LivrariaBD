
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert} from "react-native";
import { API } from "../api";

export default function Vestibulares({ navigation }) {

    const [nome, setNome] = useState("");
    const [lista, setLista] = useState([]);
    const [editando, setEditando] = useState(null);

    const carregar = useCallback(async () => {
        try {
            const resp = await fetch(`${API}/vestibulares`);

            if (!resp.ok) {
                throw new Error(`Erro HTTP: ${resp.status}`);
            }

            const dados = await resp.json();
            setLista(dados);

        } catch (erro) {
            console.error("Erro ao carregar vestibulares:", erro);
        }
    }, []);

    async function criar() {

        if (nome.trim() === "") {
            Alert.alert("Atenção", "Informe o nome do vestibular.");
            return;
        }

        try {
            const resp = await fetch(`${API}/vestibulares`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nome: nome.trim(),
                    ano: 2027
                })
            });

            if (!resp.ok) {
                throw new Error(`Erro HTTP: ${resp.status}`);
            }

            setNome("");
            await carregar();
            Alert.alert("Sucesso", "Vestibular cadastrado com sucesso.");

        } catch (erro) {
            console.error("Erro ao criar vestibular:", erro);
            Alert.alert("Erro", "Não foi possível cadastrar o vestibular.");
        }
    }

    async function excluir(id) {

        try {
            const resp = await fetch(`${API}/vestibulares/${id}`, {
                method: "DELETE"
            });

            if (!resp.ok) {
                throw new Error(`Erro HTTP: ${resp.status}`);
            }

            await carregar();
            Alert.alert("Sucesso", "Vestibular excluído com sucesso.");

        } catch (erro) {
            console.error("Erro ao excluir vestibular:", erro);
            Alert.alert("Erro", "Não foi possível excluir o vestibular.");
        }
    }

    function confirmarExclusao(item) {

        Alert.alert(
            "Excluir vestibular",
            `Deseja excluir ${item.nome}? Os livros associados também serão excluídos.`,
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Excluir",
                    style: "destructive",
                    onPress: () => excluir(item.id)
                }
            ]
        );
    }

    function iniciarEdicao(item) {
        setEditando(item);
        setNome(item.nome);
    }

    async function atualizar() {

        if (nome.trim() === "") {
            Alert.alert("Atenção", "Informe o nome do vestibular.");
            return;
        }

        if (editando === null) {
            return;
        }

        try {
            const resp = await fetch(`${API}/vestibulares/${editando.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nome: nome.trim(),
                    ano: editando.ano
                })
            });

            if (!resp.ok) {
                throw new Error(`Erro HTTP: ${resp.status}`);
            }

            setNome("");
            setEditando(null);

            await carregar();
            Alert.alert("Sucesso", "Vestibular atualizado com sucesso.");

        } catch (erro) {
            console.error("Erro ao atualizar vestibular:", erro);
            Alert.alert("Erro", "Não foi possível atualizar o vestibular.");
        }
    }

    function cancelarEdicao() {
        setEditando(null);
        setNome("");
    }

    useFocusEffect(
        useCallback(() => {
            carregar();
        }, [carregar])
    );


    return (
        <View style={styles.container}>

            <View style={styles.cabecalho}>
                <Text style={styles.titulo}>
                    Seus vestibulares
                </Text>

                <Text style={styles.descricao}>
                    Organize suas leituras obrigatórias.
                </Text>
            </View>

            <View style={styles.conteudo}>

                <View style={styles.formulario}>

                    <Text style={styles.tituloFormulario}>
                        {editando ? "Editar vestibular" : "Novo vestibular"}
                    </Text>

                    <TextInput
                        style={styles.campo}
                        placeholder="Nome do vestibular"
                        placeholderTextColor="#94A3B8"
                        value={nome}
                        onChangeText={setNome}
                    />

                    <TouchableOpacity
                        style={styles.botaoPrincipal}
                        onPress={editando ? atualizar : criar}
                    >
                        <Text style={styles.textoBotaoPrincipal}>
                            {editando
                                ? "Salvar alterações"
                                : "Cadastrar vestibular"}
                        </Text>
                    </TouchableOpacity>

                    {editando && (
                        <TouchableOpacity
                            style={styles.botaoCancelar}
                            onPress={cancelarEdicao}
                        >
                            <Text style={styles.textoBotaoSecundario}>
                                Cancelar edição
                            </Text>
                        </TouchableOpacity>
                    )}

                </View>

                <View style={styles.cabecalhoLista}>

                    <Text style={styles.tituloLista}>
                        VESTIBULARES CADASTRADOS
                    </Text>

                    <Text style={styles.contador}>
                        {lista.length}
                    </Text>

                </View>

                <FlatList
                    data={lista}
                    keyExtractor={(item) => String(item.id)}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    keyboardShouldPersistTaps="handled"
                    renderItem={({ item }) => (

                        <View style={styles.item}>

                            <Text style={styles.nomeVestibular}>
                                {item.nome}
                            </Text>

                            <View style={styles.informacoes}>

                                <Text style={styles.anoVestibular}>
                                    {item.ano}
                                </Text>

                                <Text style={styles.quantidadeLivros}>
                                    {item.livros?.length ?? 0} livro(s)
                                </Text>

                            </View>

                            <TouchableOpacity
                                style={styles.botaoPrincipal}
                                onPress={() => navigation.navigate("Livros", {
                                    vestibularId: item.id
                                })}
                            >
                                <Text style={styles.textoBotaoPrincipal}>
                                    Ver livros
                                </Text>
                            </TouchableOpacity>

                            <View style={styles.acoes}>

                                <TouchableOpacity
                                    style={styles.botaoEditar}
                                    onPress={() => iniciarEdicao(item)}
                                >
                                    <Text style={styles.textoBotaoSecundario}>
                                        Editar
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={[
                                        styles.botaoExcluir,
                                        editando?.id === item.id &&
                                        styles.botaoDesabilitado
                                    ]}
                                    disabled={editando?.id === item.id}
                                    onPress={() => confirmarExclusao(item)}
                                >
                                    <Text style={styles.textoExcluir}>
                                        Excluir
                                    </Text>
                                </TouchableOpacity>

                            </View>

                        </View>
                    )}

                    ListEmptyComponent={
                        <Text style={styles.listaVazia}>
                            Nenhum vestibular cadastrado.
                        </Text>
                    }
                />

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
        paddingHorizontal: 25,
        paddingVertical: 25
    },

    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#FFFFFF"
    },

    descricao: {
        fontSize: 14,
        color: "#CBD5E1",
        marginTop: 8
    },

    conteudo: {
        flex: 1,
        padding: 20
    },

    formulario: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 18,
        marginBottom: 20,
        elevation: 2
    },

    tituloFormulario: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#0F172A",
        marginBottom: 15
    },

    campo: {
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: 10,
        padding: 12,
        fontSize: 15,
        color: "#0F172A",
        marginBottom: 15
    },

    botaoPrincipal: {
        backgroundColor: "#2563EB",
        borderRadius: 10,
        padding: 13,
        alignItems: "center"
    },

    textoBotaoPrincipal: {
        color: "#FFFFFF",
        fontWeight: "bold",
        fontSize: 14
    },

    botaoCancelar: {
        backgroundColor: "#F1F5F9",
        borderRadius: 10,
        padding: 13,
        marginTop: 10,
        alignItems: "center"
    },

    cabecalhoLista: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15
    },

    tituloLista: {
        fontSize: 11,
        fontWeight: "bold",
        color: "#64748B",
        letterSpacing: 0.5
    },

    contador: {
        backgroundColor: "#E2E8F0",
        color: "#475569",
        fontWeight: "bold",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20
    },

    item: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 18,
        marginBottom: 15,
        elevation: 2
    },

    nomeVestibular: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#0F172A",
        marginBottom: 10
    },

    informacoes: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 15
    },

    anoVestibular: {
        backgroundColor: "#EFF6FF",
        color: "#2563EB",
        fontWeight: "bold",
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
        marginRight: 12
    },

    quantidadeLivros: {
        color: "#64748B",
        fontSize: 14
    },

    acoes: {
        flexDirection: "row",
        marginTop: 10,
        gap: 10
    },

    botaoEditar: {
        flex: 1,
        backgroundColor: "#F1F5F9",
        borderRadius: 8,
        padding: 12,
        alignItems: "center"
    },

    textoBotaoSecundario: {
        color: "#475569",
        fontWeight: "bold"
    },

    botaoExcluir: {
        flex: 1,
        backgroundColor: "#FEF2F2",
        borderRadius: 8,
        padding: 12,
        alignItems: "center"
    },

    textoExcluir: {
        color: "#DC2626",
        fontWeight: "bold"
    },

    botaoDesabilitado: {
        opacity: 0.4
    },

    listaVazia: {
        color: "#64748B",
        textAlign: "center",
        marginTop: 20
    }

});


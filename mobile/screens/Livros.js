
import { useState, useEffect } from "react";
import {View, Text, FlatList, StyleSheet, TextInput, TouchableOpacity, Alert} from "react-native";
import { API } from "../api";

export default function Livros({ route }) {

    const { vestibularId } = route.params;
    const [vestibular, setVestibular] = useState(null);
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [editando, setEditando] = useState(null);

    async function carregar() {
        try {
            const resp = await fetch(`${API}/vestibulares/${vestibularId}`);

            if (!resp.ok) {
                throw new Error(`Erro HTTP: ${resp.status}`);
            }

            const dados = await resp.json();

            setVestibular(dados);

        } catch (erro) {
            console.error("Erro ao carregar livros:", erro);
        }
    }

    async function cadastrarLivro() {

        if (titulo.trim() === "" || autor.trim() === "") {
            Alert.alert("Atenção", "Preencha o título e o autor.");
            return;
        }

        try {
            const resp = await fetch(
                `${API}/vestibulares/${vestibularId}/livros`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        titulo: titulo.trim(),
                        autor: autor.trim()
                    })
                }
            );

            if (!resp.ok) {
                throw new Error(`Erro HTTP: ${resp.status}`);
            }

            setTitulo("");
            setAutor("");

            await carregar();
            Alert.alert("Sucesso", "Livro cadastrado com sucesso.");

        } catch (erro) {
            console.error("Erro ao cadastrar livro:", erro);
            Alert.alert("Erro", "Não foi possível cadastrar o livro.");
        }
    }

    function iniciarEdicao(item) {
        setEditando(item);
        setTitulo(item.titulo);
        setAutor(item.autor);
    }

    async function atualizarLivro() {

        if (titulo.trim() === "" || autor.trim() === "") {
            Alert.alert("Atenção", "Preencha o título e o autor.");
            return;
        }

        if (editando === null) {
            return;
        }

        try {
            const resp = await fetch(`${API}/livros/${editando.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    titulo: titulo.trim(),
                    autor: autor.trim()
                })
            });

            if (!resp.ok) {
                throw new Error(`Erro HTTP: ${resp.status}`);
            }

            setTitulo("");
            setAutor("");
            setEditando(null);

            await carregar();
            Alert.alert("Sucesso", "Livro atualizado com sucesso.");

        } catch (erro) {
            console.error("Erro ao atualizar livro:", erro);
            Alert.alert("Erro", "Não foi possível atualizar o livro.");
        }
    }

    function cancelarEdicao() {
        setEditando(null);
        setTitulo("");
        setAutor("");
    }

    async function excluirLivro(id) {

        try {
            const resp = await fetch(`${API}/livros/${id}`, {
                method: "DELETE"
            });

            if (!resp.ok) {
                throw new Error(`Erro HTTP: ${resp.status}`);
            }

            await carregar();
            Alert.alert("Sucesso", "Livro excluído com sucesso.");

        } catch (erro) {
            console.error("Erro ao excluir livro:", erro);
            Alert.alert("Erro", "Não foi possível excluir o livro.");
        }
    }

    function confirmarExclusao(item) {

        Alert.alert(
            "Excluir livro",
            `Deseja excluir o livro "${item.titulo}"?`,
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Excluir",
                    style: "destructive",
                    onPress: () => excluirLivro(item.id)
                }
            ]
        );
    }

    useEffect(() => {
        carregar();
    }, [vestibularId]);


    if (vestibular === null) {
        return (
            <View style={styles.carregamento}>
                <Text style={styles.textoCarregamento}>
                    Carregando informações...
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>

            <View style={styles.cabecalho}>

                <Text style={styles.titulo}>
                    {vestibular.nome}
                </Text>

                <Text style={styles.descricao}>
                    {vestibular.ano} • Leituras obrigatórias
                </Text>

            </View>

            <View style={styles.conteudo}>

                <View style={styles.formulario}>

                    <Text style={styles.tituloFormulario}>
                        {editando ? "Editar livro" : "Novo livro"}
                    </Text>

                    <TextInput
                        style={styles.campo}
                        placeholder="Título do livro"
                        placeholderTextColor="#94A3B8"
                        value={titulo}
                        onChangeText={setTitulo}
                    />

                    <TextInput
                        style={styles.campo}
                        placeholder="Autor do livro"
                        placeholderTextColor="#94A3B8"
                        value={autor}
                        onChangeText={setAutor}
                    />

                    <TouchableOpacity
                        style={styles.botaoPrincipal}
                        onPress={editando
                            ? atualizarLivro
                            : cadastrarLivro}
                    >
                        <Text style={styles.textoBotaoPrincipal}>
                            {editando
                                ? "Salvar alterações"
                                : "Cadastrar livro"}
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
                        LIVROS CADASTRADOS
                    </Text>

                    <Text style={styles.contador}>
                        {vestibular.livros.length}
                    </Text>

                </View>

                <FlatList
                    data={vestibular.livros}
                    keyExtractor={(item) => String(item.id)}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    keyboardShouldPersistTaps="handled"
                    renderItem={({ item }) => (

                        <View style={styles.item}>

                            <Text style={styles.tituloLivro}>
                                {item.titulo}
                            </Text>

                            <Text style={styles.autor}>
                                {item.autor}
                            </Text>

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
                            Nenhum livro cadastrado.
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

    carregamento: {
        flex: 1,
        backgroundColor: "#F1F5F9",
        justifyContent: "center",
        alignItems: "center"
    },

    textoCarregamento: {
        color: "#64748B",
        fontSize: 16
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

    tituloLivro: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#0F172A"
    },

    autor: {
        fontSize: 14,
        color: "#64748B",
        marginTop: 6,
        marginBottom: 8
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

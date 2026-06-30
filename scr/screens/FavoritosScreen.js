// src/screens/FavoritosScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";

import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  orderBy,
  query,
} from "firebase/firestore";

import { db } from "../services/firebaseConfig";

export default function FavoritosScreen() {
  const [favoritos, setFavoritos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [novoApelido, setNovoApelido] = useState("");

  useEffect(() => {
    const favoritosRef = collection(db, "favoritos");

    const q = query(favoritosRef, orderBy("nome"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista = [];

      snapshot.forEach((documento) => {
        lista.push({
          idDocumento: documento.id,
          ...documento.data(),
        });
      });

      setFavoritos(lista);
    });

    return () => unsubscribe();
  }, []);

  const iniciarEdicao = (pokemon) => {
    setEditandoId(pokemon.idDocumento);
    setNovoApelido(pokemon.apelido || "");
  };

  const salvarApelido = async (idDocumento) => {
    if (novoApelido.trim() === "") {
      Alert.alert("Atenção", "Digite um apelido para o Pokémon.");
      return;
    }

    try {
      const favoritoRef = doc(db, "favoritos", idDocumento);

      await updateDoc(favoritoRef, {
        apelido: novoApelido,
      });

      Alert.alert("Sucesso", "Apelido atualizado!");
      setEditandoId(null);
      setNovoApelido("");
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível atualizar o apelido.");
    }
  };

  const excluirFavorito = async (idDocumento) => {
    Alert.alert(
      "Excluir favorito",
      "Tem certeza que deseja remover esse Pokémon dos favoritos?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              const favoritoRef = doc(db, "favoritos", idDocumento);
              await deleteDoc(favoritoRef);

              Alert.alert("Removido", "Pokémon excluído dos favoritos.");
            } catch (error) {
              console.log(error);
              Alert.alert("Erro", "Não foi possível excluir o favorito.");
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.imagem }} style={styles.imagem} />

        <View style={styles.info}>
          <Text style={styles.nome}>{item.nome?.toUpperCase()}</Text>

          <Text style={styles.tipo}>
            Tipo: {item.tipo1}
            {item.tipo2 ? ` / ${item.tipo2}` : ""}
          </Text>

          <Text style={styles.apelido}>
            Apelido: {item.apelido || "Sem apelido"}
          </Text>

          {editandoId === item.idDocumento ? (
            <View style={styles.areaEdicao}>
              <TextInput
                style={styles.input}
                placeholder="Novo apelido"
                value={novoApelido}
                onChangeText={setNovoApelido}
              />

              <TouchableOpacity
                style={styles.btnSalvar}
                onPress={() => salvarApelido(item.idDocumento)}
              >
                <Text style={styles.txtBtn}>Salvar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.btnCancelar}
                onPress={() => {
                  setEditandoId(null);
                  setNovoApelido("");
                }}
              >
                <Text style={styles.txtBtn}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.areaBotoes}>
              <TouchableOpacity
                style={styles.btnEditar}
                onPress={() => iniciarEdicao(item)}
              >
                <Text style={styles.txtBtn}>✏️ Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.btnExcluir}
                onPress={() => excluirFavorito(item.idDocumento)}
              >
                <Text style={styles.txtBtn}>🗑 Excluir</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⭐ Pokémon Favoritos</Text>

      {favoritos.length === 0 ? (
        <Text style={styles.subtitle}>
          Nenhum Pokémon favoritado ainda.
        </Text>
      ) : (
        <FlatList
          data={favoritos}
          keyExtractor={(item) => item.idDocumento}
          renderItem={renderItem}
          contentContainerStyle={styles.lista}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#333",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 40,
  },

  lista: {
    paddingBottom: 30,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  imagem: {
    width: 90,
    height: 90,
    backgroundColor: "#f0f0f0",
    borderRadius: 45,
    marginRight: 12,
  },

  info: {
    flex: 1,
    justifyContent: "center",
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#E33535",
  },

  tipo: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },

  apelido: {
    fontSize: 14,
    color: "#3B5BA5",
    fontWeight: "bold",
    marginTop: 4,
  },

  areaBotoes: {
    flexDirection: "row",
    marginTop: 10,
    gap: 8,
  },

  areaEdicao: {
    marginTop: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
  },

  btnEditar: {
    backgroundColor: "#3B5BA5",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  btnExcluir: {
    backgroundColor: "#E33535",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  btnSalvar: {
    backgroundColor: "#59cc17",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginBottom: 6,
  },

  btnCancelar: {
    backgroundColor: "#777",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  txtBtn: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
});
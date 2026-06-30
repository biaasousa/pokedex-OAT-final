import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Alert,
} from "react-native";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../services/firebaseConfig";

export default function DetalhesScreen({ route, navigation }) {
  const pokemon = route.params?.pokemon;

  const escalaImagem = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(escalaImagem, {
      toValue: 1,
      friction: 4,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, []);

  if (!pokemon) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Nenhum Pokémon selecionado</Text>
        <Text style={styles.subtitle}>
          Volte para a Home e toque em um Pokémon para ver os detalhes.
        </Text>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.txtBtn}>Voltar para Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const favoritarPokemon = async () => {
  try {
    await addDoc(collection(db, "favoritos"), {
      pokemonId: pokemon.id,
      nome: pokemon.nome,
      imagem: pokemon.imagem,
      tipo1: pokemon.tipo1,
      tipo2: pokemon.tipo2 || null,
      altura: pokemon.altura,
      peso: pokemon.peso,
      habilidades: pokemon.habilidades || [],
      apelido: "",
    });

    Alert.alert("Sucesso", "Pokémon adicionado aos favoritos!");
    navigation.navigate("Favoritos");
  } catch (error) {
    console.log(error);
    Alert.alert("Erro", "Não foi possível favoritar o Pokémon.");
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📋 Detalhes do Pokémon</Text>

      <View style={styles.idContainer}>
        <Text style={styles.idText}>
          #{String(pokemon.id).padStart(3, "0")}
        </Text>
      </View>

      <Animated.View style={{ transform: [{ scale: escalaImagem }] }}>
        <View style={styles.areaImagem}>
          <Image source={{ uri: pokemon.imagem }} style={styles.imagemPoke} />
        </View>
      </Animated.View>

      <View style={styles.card}>
        <Text style={styles.nome}>{pokemon.nome.toUpperCase()}</Text>

        <View style={styles.linha}>
          <Text style={styles.label}>Tipo 1:</Text>
          <Text style={styles.valor}>{pokemon.tipo1}</Text>
        </View>

        {pokemon.tipo2 && (
          <View style={styles.linha}>
            <Text style={styles.label}>Tipo 2:</Text>
            <Text style={styles.valor}>{pokemon.tipo2}</Text>
          </View>
        )}

        <View style={styles.linha}>
          <Text style={styles.label}>Altura:</Text>
          <Text style={styles.valor}>{pokemon.altura}</Text>
        </View>

        <View style={styles.linha}>
          <Text style={styles.label}>Peso:</Text>
          <Text style={styles.valor}>{pokemon.peso}</Text>
        </View>

        <Text style={styles.labelHabilidades}>Habilidades:</Text>

        {pokemon.habilidades?.map((habilidade, index) => (
          <Text key={index} style={styles.habilidade}>
            • {habilidade}
          </Text>
        ))}
      </View>

      <TouchableOpacity style={styles.btnFavoritar} onPress={favoritarPokemon}>
        <Text style={styles.txtBtn}>⭐ Favoritar Pokémon</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btnVoltar}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.txtBtn}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 15,
    color: "#333",
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },

  idContainer: {
    backgroundColor: "#3B5BA5",
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 12,
  },

  idText: {
    color: "#FFDE00",
    fontWeight: "bold",
    fontSize: 16,
  },

  areaImagem: {
    marginVertical: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 120,
    padding: 20,
  },

  imagemPoke: {
    width: 180,
    height: 180,
  },

  card: {
    backgroundColor: "#fff",
    width: "90%",
    padding: 20,
    borderRadius: 24,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    marginTop: 10,
  },

  nome: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#E33535",
    textAlign: "center",
    marginBottom: 15,
  },

  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },

  valor: {
    fontSize: 16,
    color: "#555",
  },

  labelHabilidades: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginTop: 12,
    marginBottom: 5,
  },

  habilidade: {
    fontSize: 15,
    color: "#555",
    marginLeft: 5,
    marginBottom: 3,
  },

  btnFavoritar: {
    backgroundColor: "#3B5BA5",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
    elevation: 3,
    marginTop: 20,
  },

  btnVoltar: {
    backgroundColor: "#E33535",
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 30,
    elevation: 3,
    marginTop: 10,
  },

  btn: {
    backgroundColor: "#E33535",
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 30,
    elevation: 3,
    marginTop: 10,
  },

  txtBtn: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
  },
});
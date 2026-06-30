import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import React, { useState, useEffect } from "react";

export default function HomeScreen({ navigation }) {
  const [pokemon, setPokemon] = useState(null);
  const [id, setId] = useState(1);
  const [nomeBusca, setNomeBusca] = useState("");
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    fetchPokemon(id);
  }, [id]);

  const fetchPokemon = async (valorBusca) => {
    try {
      setCarregando(true);

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${valorBusca}`
      );

      if (!response.ok) {
        Alert.alert("Erro", "Pokémon não encontrado.");
        return;
      }

      const data = await response.json();

      const poke = {
        id: data.id,
        nome: data.name,
        imagem: data.sprites.front_default,
        tipo1: data.types[0]?.type.name,
        tipo2: data.types[1]?.type.name,
        altura: data.height,
        peso: data.weight,
        habilidades: data.abilities.map((item) => item.ability.name),
      };

      setPokemon(poke);
      setId(data.id);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível buscar o Pokémon.");
    } finally {
      setCarregando(false);
    }
  };

  const buscarPokemon = () => {
    if (nomeBusca.trim() === "") {
      Alert.alert("Atenção", "Digite um nome ou ID de Pokémon.");
      return;
    }

    const busca = nomeBusca.toLowerCase().trim();
    fetchPokemon(busca);
    setNomeBusca("");
  };

  const irParaDetalhes = () => {
    if (pokemon) {
      navigation.navigate("Detalhes", { pokemon });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.areaLogo}>
        <Image source={require("../../assets/logo.png")} style={styles.logo} />
      </View>

      <TouchableOpacity
        style={styles.btnFavoritos}
        onPress={() => navigation.navigate("Favoritos")}
      >
        <Text style={styles.txtBtn}>⭐ Ver Favoritos</Text>
      </TouchableOpacity>

      <View style={styles.idContainer}>
        <Text style={styles.idText}>
          #{String(pokemon?.id || 1).padStart(3, "0")}
        </Text>
      </View>

      <View style={styles.areaBusca}>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="🔍 Buscar Pokémon ou ID..."
            value={nomeBusca}
            onChangeText={setNomeBusca}
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        <TouchableOpacity style={styles.btnBuscar} onPress={buscarPokemon}>
          <Text style={styles.txtBtn}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {carregando ? (
        <Text style={styles.carregando}>Carregando...</Text>
      ) : (
        <>
          <TouchableOpacity style={styles.cardPokemon} onPress={irParaDetalhes}>
            <View style={styles.areaImagem}>
              <Image source={{ uri: pokemon?.imagem }} style={styles.imagemPoke} />
            </View>

            <View style={styles.areaDesc}>
              <View style={styles.areaNome}>
                <Text>ID: {pokemon?.id} | Nome: </Text>
                <Text style={styles.nomePokemon}>
                  {pokemon?.nome?.toUpperCase()}
                </Text>
              </View>

              <View style={styles.areaTipo}>
                <Text>Tipo:</Text>
                <Text>{pokemon?.tipo1}</Text>
                {pokemon?.tipo2 && <Text>| Tipo 02: {pokemon.tipo2}</Text>}
              </View>

              <Text style={styles.textoDetalhes}>
                Toque no card para ver detalhes
              </Text>
            </View>
          </TouchableOpacity>

          <View style={styles.areaBtn}>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => {
                if (pokemon?.id > 1) {
                  setId(pokemon.id - 1);
                }
              }}
            >
              <Text style={styles.txtBtn}>Anterior</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => setId((pokemon?.id || 1) + 1)}
            >
              <Text style={styles.txtBtn}>Próximo</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.btnInicio} onPress={() => setId(1)}>
            <Text style={styles.txtBtn}>Voltar para o primeiro</Text>
          </TouchableOpacity>
        </>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 30,
  },

  areaLogo: {
    marginTop: 20,
    marginBottom: 20,
  },

  logo: {
    resizeMode: "contain",
    width: 220,
    height: 90,
  },

  btnFavoritos: {
    backgroundColor: "#3B5BA5",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginBottom: 15,
  },

  areaBusca: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
    paddingHorizontal: 20,
  },

  input: {
    padding: 14,
    paddingHorizontal: 20,
    fontSize: 14,
    borderRadius: 20,
  },

  inputContainer: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#ddd",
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

  cardPokemon: {
    alignItems: "center",
  },

  areaImagem: {
    marginVertical: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 100,
    padding: 10,
  },

  imagemPoke: {
    width: 150,
    height: 150,
  },

  areaDesc: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 24,
    alignItems: "center",
    elevation: 6,
    width: 280,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    marginVertical: 20,
  },

  areaNome: {
    flexDirection: "row",
    gap: 5,
    marginTop: 10,
  },

  nomePokemon: {
    fontSize: 14,
    fontWeight: "bold",
  },

  areaTipo: {
    flexDirection: "row",
    gap: 5,
    marginTop: 5,
  },

  textoDetalhes: {
    marginTop: 12,
    color: "#E33535",
    fontWeight: "bold",
  },

  areaBtn: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },

  btn: {
    backgroundColor: "#E33535",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 30,
    elevation: 3,
    marginHorizontal: 4,
  },

  btnInicio: {
    backgroundColor: "#E33535",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 30,
    elevation: 3,
    marginTop: 12,
  },

  btnBuscar: {
    backgroundColor: "#59cc17",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    elevation: 3,
    marginHorizontal: 2,
  },

  txtBtn: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
  },

  carregando: {
    marginTop: 40,
    fontSize: 18,
    fontWeight: "bold",
    color: "#E33535",
  },
});
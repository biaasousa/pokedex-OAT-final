import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { TextInput } from "react-native";

export default function App() {
  const [pokemon, setPokemon] = useState(null);
  const [id, setId] = useState(1);
  const [nomeBusca, setNomeBusca] = useState("");

  useEffect(() => {
    fetchPokemon();
  }, [id]);

  const fetchPokemon = async () => {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await response.json();

      const poke = {
        id: data.id,
        nome: data.name,
        imagem: data.sprites.front_default,
        tipo1: data.types[0]?.type.name,
        tipo2: data.types[1]?.type.name,
      };
      setPokemon(poke);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.areaLogo}>
        <Image source={require("./assets/logo.png")} />
      </View>

      <View style={styles.idContainer}>
        <Text style={styles.idText}>#{String(pokemon?.id).padStart(3, '0')}</Text>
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

        <TouchableOpacity
         style={styles.btnBuscar}
         onPress={() => {
          if (nomeBusca.trim() !== ""){

            const valor = Number(nomeBusca);
            if(!isNaN(valor)) {
              if (valor > 0){
                setId(valor);
              } else {
                alert("Digite um ID ou nome de Pokémon válido.");
              }
            } else {
            setId(nomeBusca.toLowerCase());
            }
            setNomeBusca("");
          }
         }}
        >

          <Text style={styles.txtBtn}>Buscar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.areaImagem}>
        <Image source={{ uri: pokemon?.imagem }} style={styles.imagemPoke} />
      </View>

      <View style={styles.areaDesc}>
        <View style={styles.areaNome}>
          <Text>ID: {pokemon?.id} | Nome: </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold"}}>
            {pokemon?.nome?.toUpperCase()}
          </Text>
        </View>
        <View style={styles.areaTipo}>
          <Text>Tipo:</Text>
          <Text>{pokemon?.tipo1}</Text>
          {pokemon?.tipo2 && <Text>| Tipo 02: {pokemon.tipo2}</Text>}
        </View>
      </View>

      <View style={styles.areaBtn}>
        <TouchableOpacity style={styles.btn} 
        onPress={() => {
          if (id > 1 ) {
            setId(id - 1);
          }
        }}
        >
          <Text style={styles.txtBtn}>Anterior</Text>
        </TouchableOpacity> 
          
        <TouchableOpacity style={styles.btn} onPress={() => setId(id + 1)}>
          <Text style={styles.txtBtn}>Próximo</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.btn} onPress={() => setId(1)}>
          <Text style={styles.txtBtn}>Voltar para o primeiro</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 50,
  },

  areaBusca:{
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

  areaLogo: {
    margin: 60,
  },
  areaImagem: {
    marginVertical: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 100,
    padding: 10,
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
  areaTipo: {
    flexDirection: "row",
    gap: 5,
    marginTop: 5,
  },
  areaBtn: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
    marginBottom: 100,
  },

  btn: {
    backgroundColor: "#E33535",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 30, 
    elevation: 3,
    marginHorizontal: 4,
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
    color: "white"
  },
  imagemPoke: {
    width: 150,
    height: 150,
  },

  idContainer: {
  backgroundColor: '#3B5BA5',
  paddingHorizontal: 16,
  paddingVertical: 4,
  borderRadius: 20,
  marginBottom: 12,
  },

  idText: {
  color: '#FFDE00',
  fontWeight: 'bold',
  fontSize: 16,
  }, 
});

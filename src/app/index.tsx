import { styles } from "@/styles/indexStyle";
import axios from "axios";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export default function Home() {

  const [cep, setCep] = useState("");

  async function buscarCep() {
    const resposta = await axios.get(
      "https://viacep.com.br/ws/01001000/json/"
    );

    console.log(resposta.data);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Consulta de CEP</Text>
      <TextInput value={cep} onChangeText={setCep} />
      <Pressable onPress={buscarCep}>
        <Text>Buscar CEP</Text>
      </Pressable>
    </View>
  );
}
import { View, Text } from "react-native";
import { styles } from "@/styles/enderecoCardStyle";

type EnderecoCardProps = {
    cep: String;
    logradouro: String;
    bairro: String;
    cidade: String;
    uf: String;
};

export default function EnderecoCard({
    cep, logradouro, bairro, cidade, uf
}: EnderecoCardProps) {

    return (
        <View style={styles.card}>
            <Text>CEP: {cep}</Text>
            <Text>Rua: {logradouro}</Text>
            <Text>Bairro: {bairro}</Text>
            <Text>Cidade: {cidade}</Text>
            <Text>UF: {uf}</Text>
        </View>
    );
}
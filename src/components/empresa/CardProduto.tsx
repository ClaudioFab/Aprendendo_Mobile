import type { Produto } from "@/data/produtos";
import { StyleSheet, Text, View } from "react-native";

type CardProdutoProps = {
  produto: Produto;
};

export default function CardProduto({ produto }: CardProdutoProps) {
  const disponivel = produto.estoque > 0;

  return (
    <View style={estilo.card}>
      <Text style={estilo.nome}>{produto.nome}</Text>

      <Text style={estilo.categoria}>{produto.categoria}</Text>

      <Text style={estilo.preco}>
        {produto.preco.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </Text>

      <Text style={estilo.estoque}>Estoque: {produto.estoque}</Text>

      <Text style={[estilo.situacao, {
        color: disponivel ? '#15803D' : '#DC2626'
      }]}>
        {disponivel ? "Produto disponivel." : "Produto indisponivel."}

      </Text>
    </View>
  );
}

// Estilos do componente.
const estilo = StyleSheet.create({
  card: {
    backgroundColor: "#09090a",
    padding: 20,
    borderRadius: 12,
    marginTop: 16,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: "#8d8e8f",
  },
  nome: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#cbd4e9",
    marginBottom: 6,
  },
  categoria: {
    fontSize: 14,
    color: "#96a5b9",
    marginBottom: 12,
  },

  preco: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#1D4ED8",
    marginBottom: 10,
  },
  estoque: {
    fontSize: 14,
    color: "#e8eaec",
    marginBottom: 8,
  },
  situacao: {
    fontSize: 14,
    fontWeight: "bold",
  },
});

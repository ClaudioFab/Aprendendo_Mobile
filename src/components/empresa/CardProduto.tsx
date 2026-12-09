import type { Produto } from "@/data/produtos";
import { Text, View } from "react-native";

type CardProdutoProps = {
  produto: Produto;
};

export default function CardProduto({ produto }: CardProdutoProps) {
  const disponivel = produto.estoque > 0;

  return (
    <View>
      
      <Text>
        {produto.nome}
      </Text>

      <Text>
        {produto.categoria}
      </Text>

      <Text>
        {produto.preco}
      </Text>

      <Text>
        {produto.estoque}
      </Text>

    </View>
  );
}

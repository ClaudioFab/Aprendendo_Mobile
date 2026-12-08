//const produtos = ['Notebook', 'Mouse', 'Teclado'];
//console.log(produtos);

import { Text, View } from "react-native";

const produtos = [
  { idProduto: 1, nome: "Notebook", preco: 3500 },
  { idProduto: 2, nome: "Mouse", preco: 150 },
  { idProduto: 3, nome: "Teclado", preco: 250 },
];

export default function HomeScreen() {
  //const nomes = produtos.map((produto) => (produto.nome, produto.preco));

  return (
    <View>
      {produtos.map((produto) => (
        //Informação exibida*
        <Text key={produto.idProduto}>
          {produto.nome} - R$ {produto.preco.toFixed(2)}
        </Text>
      ))}
    </View>
  );
}

// export default function HomeScreen() {
//        const nomes = produtos.map((produto)=> produto.nome);
//        return(
//         <View>
//             <Text>{nomes.join(", ")} </Text>
//         </View>
//     );
// }
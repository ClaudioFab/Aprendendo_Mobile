//Importação de recursos
import {
  StyleSheet,
  Text,
  ScrollView,
  FlatList,
  View,
  TouchableOpacity,
} from "react-native";

//Importação do Link para navegação
import { produtos } from "@/data/produtos";

import CardProduto from "@/components/empresa/CardProduto";
import Header from "@/components/empresa/header2";
import Footer from "@/components/empresa/footer";
import Service from "@/components/empresa/service";

import { FooterComponent } from "react-native-screens/lib/typescript/components/ScreenFooter";

import { Link } from "expo-router";

//Filtrando produtos que possuem estoque maior que zero.
//Ordenando por menor preço.
//---------------------------------------------------------------------------
const produtosDisponiveis = produtos
.filter(( (produto) => produto.estoque > 0))
//.sort((a, b) => a.preco - b.preco);Variante com =>
.sort(function(a, b){return a.preco - b.preco});
//---------------------------------------------------------------------------

export default function HomeScreen() {
  return (
    <ScrollView>
      <FlatList
        style={estilo.container}
        //Alterando data para filtrar com filter()
        data={produtosDisponiveis}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CardProduto produto={item} />}
        ListHeaderComponent={
          <View>
            <Header nome="Wayne BatCorp" slogan="Recursos para Gotham LTDA®" />

            <Text style={estilo.titulo}>Catálogo de Produtos</Text>

            <Text style={estilo.produtos}>
       
              Cadastrados: {produtos.length}
              {"\n"}{"\n"}
              Disponíveis: {produtosDisponiveis.length}

            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={estilo.vazio}>Nenhum Produto cadastrado.</Text>
        }
        ListFooterComponent={
          <View>
            {/*Botão de navegação para o index */}
            {/*-----------------------------------------------------------------*/}
            <Link href="/" asChild>
              <TouchableOpacity style={estilo.botao}>
                <Text style={estilo.textoBotao}>Voltar</Text>
              </TouchableOpacity>
            </Link>
            {/*-----------------------------------------------------------------*/}

            <Footer />
          </View>
        }
      />
    </ScrollView>
  );
}

// Index.
const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#454545",
    padding: 20,
  },
  conteudo: {
    padding: 20,
    flexGrow: 1,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginTop: 28,
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: "#64748B",
    marginBottom: 20,
  },
  vazio: {
    textAlign: "center",
    fontSize: 16,
    color: "#64748B",
    marginTop: 40,
  },
  produtos: {
    color: "#acafb3",
    fontSize: 15,
    fontWeight: "bold",
  },

  //Estilos para o botão e o texto dele
  botao: {
    backgroundColor: "black",
    padding: 15,
    fontWeight: "bold",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
    borderWidth: 5,
    borderColor: "#fcfcfc",
  },
  textoBotao: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

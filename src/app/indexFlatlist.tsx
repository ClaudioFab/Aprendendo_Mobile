//Importação de recursos
import { StyleSheet, Text, ScrollView, FlatList, View } from "react-native";
import { produtos } from "@/data/produtos";
import CardProduto from "@/components/empresa/CardProduto";
import Header from "@/components/empresa/header2";
import Footer from "@/components/empresa/footer";
import Service from "@/components/empresa/service";
import { FooterComponent } from "react-native-screens/lib/typescript/components/ScreenFooter";

export default function HomeScreen() {
  return (
    <ScrollView>
      <FlatList
        style={estilo.container}
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) =>
        <CardProduto produto={item} />
      }
      ListHeaderComponent={
        <View>
          <Header 
          nome="Wayne BatCorp"
          slogan="Recursos para Gotham LTDA®"
          />

          <Text style={estilo.titulo}>
            Catálogo de Produtos
          </Text>

          <Text style={estilo.produtos}>
            Produtos cadastrados: {produtos.length}
          </Text>
          
        </View>
      }
      ListEmptyComponent={
        <Text style={estilo.vazio}>
          Nenhum Produto cadastrado.
        </Text>
      }
      ListFooterComponent={
        <Footer/>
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
  produtos:{
    color: "#acafb3",
    fontSize: 15,
    fontWeight: "bold",
  },
});

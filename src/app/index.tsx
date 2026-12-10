//Importação de recursos

  //EXTRA*
// 1. ADICIONADO: TouchableOpacity na importação do react-native
import { StyleSheet, Text, ScrollView, TouchableOpacity } from "react-native";

  //EXTRA*
// 2. ADICIONADO: Importação do Link para navegação
import { Link } from "expo-router";

import Header from "@/components/empresa/header";
import Service from "@/components/empresa/service";
import Footer from "@/components/empresa/footer";

//Main
export default function HomeScreen() {
  return (
    <ScrollView style={estilo.container}>
      <Header />
      <Text style={estilo.secao}> Nossos serviços</Text>
      {/*card 1*/}
      <Service
        titulo="Desenvolvimento de Sistemas"
        descricao="Software sob medida, automação e inovação tecnológica."
        preco={199.9}
      />
      {/*card 2*/}
      <Service
        titulo="Consultoria em Tecnologia"
        descricao="Diagnóstico tecnológico e soluções estratégicas para negócios."
        preco={99.9}
      />
      {/*card 3*/}
      <Service
        titulo="Ferramentas para vigilantes"
        descricao="Criando tecnologia inovadora para empresas e pessoas vestidas de morcego."
        preco={249.9}
      />
      {/*card 4*/}
      <Service
        titulo="Suporte Técnico"
        descricao="Atendimento especializado para empresas."
        preco={399.99}
      />

      {/* EXTRA* */}
      {/* 3. ADICIONADO: Botão de navegação para o index2 */}
      <Link href="/indexFlatlist" asChild>
        <TouchableOpacity style={estilo.botao}>
          <Text style={estilo.textoBotao}>Ir para próxima página</Text>
        </TouchableOpacity>
      </Link>
      <Footer />
    </ScrollView>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#454545",
    padding: 20,
  },
  conteudo: {
    padding: 20,
  },
  secao: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginTop: 28,
  },

  //EXTRA*
  // 4. ADICIONADO: Estilos para o botão e o texto dele
  botao: {
    backgroundColor: "#121225",
    padding: 15,
    fontWeight: "bold",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  textoBotao: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

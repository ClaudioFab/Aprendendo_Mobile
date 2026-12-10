//Importação de recursos
import { StyleSheet, Text, ScrollView } from "react-native";

import Header from "@/components/empresa/header2";
import Service from "@/components/empresa/service";
import Footer from "@/components/empresa/footer";

const servicos = [
  {
    /*card 1*/
    id: 1,
    titulo: "Desenvolvimento de Sistemas",
    descricao: "Software sob medida, automação e inovação tecnológica.",
    preco: 199.9,
  },

  {
    /*card 2*/
    id: 2,
    titulo: "Consultoria em Tecnologia",
    descricao: "Diagnóstico tecnológico e soluções estratégicas para negócios.",
    preco: 99.9,
  },

  {
    /*card 3*/
    id: 3,
    titulo: "Ferramentas para vigilantes",
    descricao:
      "Criando tecnologia inovadora para empresas e pessoas vestidas de morcego.",
    preco: 249.9,
  },
  {
    /*card 4*/
    id: 4,
    titulo: "Suporte Técnico",
    descricao: "Atendimento especializado para empresas.",
    preco: 399.9,
  },
  {
    /*card 5*/
    id: 5,
    titulo: "Desenvolvimento de Sistemas",
    descricao: "Software sob medida, automação e inovação tecnológica.",
    preco: 199.9,
  },
];

//Main
export default function HomeScreen() {
  return (
    <ScrollView style={estilo.container}>
      <Header
      nome="Wayne Corp"
      slogan="Recursos para Gotham LTDA®" />
      <Text style={estilo.secao}> Nossos Novos Serviços</Text>

      {servicos.map((servico) => (
        //Informação exibida(exemploMaps.tsx)
        <Service
          key={servico.id}
          titulo={servico.titulo}
          descricao={servico.descricao}
          preco={servico.preco}
        />
      ))}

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
});

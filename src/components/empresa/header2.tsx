import { StyleSheet, Text, View } from "react-native";

//Colocando Props
type HeaderProps = {
  nome: string;
  slogan: string;
};

import Images from "@/components/empresa/images";

export default function Header(props: HeaderProps) {
  return (
    <View style={estilo.container}>
      <Images endereco={require("@/assets/images/batLogo.png")} />
      <Text style={estilo.titulo}>
        {props.nome}
        </Text>

      <Text style={estilo.subtitulo}>
        {props.slogan}
        </Text>
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
    backgroundColor: "#000000",
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#8d8e8f",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
  },
  subtitulo: {
    fontSize: 14,
    color: "#888887",
    marginTop: 8,
    textAlign: "center",
  },
});

//Wayne Corp
//Recursos para Gotham LTDA®

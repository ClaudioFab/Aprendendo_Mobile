
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';

type ImageProps = {endereco: ImageSourcePropType};

//Original
//@ volta na raíz
// export default function Images() {
//   return (
//     <View >
//       <Image style={estilo.imagem}
//         source={require("@/assets/images/batLogo.png")}
//       />
//     </View>
//   );
// }

export default function Img({endereco}:ImageProps ){
    return (
        <View>
            <Image style={estilo.imagem}
                source={endereco}
            />
        </View>
    );
}

const estilo = StyleSheet.create({
  imagem: {
    width: 200,
    height: 100,
    alignSelf: "center",
    resizeMode: "contain",
    marginTop: 10,
  }
});

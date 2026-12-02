import { Image, StyleSheet, View } from 'react-native';

export default function Cabecalho() {
  return (
    <View style={styles.container}>
       <Image
                source={require('../../assets/images/cinePlay.png')}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e90f0f',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    margin: 5,
  },

   imagem:{
    width: 50,
    height: 50,
},
});
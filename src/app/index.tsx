import Cabecalho from '@/components/cabecalho';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.fundo}>

      
      <View style={styles.container}>
        <Text style={styles.titulo}>CinePlay</Text>
        <Text style={styles.subtitulo}>
          Confira os melhores filmes e séries do momento.
        </Text>
        <Cabecalho/>
      </View>

    
      <Text style={styles.boasVindas}>
        Bem-vindo ao CinePlay!
      </Text>

      <Text style={styles.destaque}>
        Filmes em cartaz
      </Text>

     
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/it.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>It a Coisa</Text>
          <Text style={styles.texto}>Suspense/Terror</Text>
          <Text style={styles.texto}>138 minutos</Text>
          <Text style={styles.texto}>Sessão: 22h00</Text>
          <Text style={styles.disponivel}>Ingressos disponíveis</Text>
        </View>
      </View>

      
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/brokebackMountain.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>Brokeback Mountain</Text>
          <Text style={styles.texto}>Drama/Rômance</Text>
          <Text style={styles.texto}>169 minutos</Text>
          <Text style={styles.texto}>Sessão: 21h15</Text>
          <Text style={styles.disponivel}>Ingressos disponíveis</Text>
        </View>
      </View>

      
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/cidadeDeus.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>Cidade Deus</Text>
          <Text style={styles.texto}>Ação/Drama</Text>
          <Text style={styles.texto}>107 minutos</Text>
          <Text style={styles.texto}>Sessão: 20h00</Text>
          <Text style={styles.esgotado}>Sessão esgotada</Text>
        </View>
      </View>

      
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/obsession.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>OBSESSION</Text>
          <Text style={styles.texto}>Terror Sobrenatural</Text>
          <Text style={styles.texto}>118 minutos</Text>
          <Text style={styles.texto}>Sessão: 19h30</Text>
          <Text style={styles.disponivel}>Ingressos disponíveis</Text>
        </View>
      </View>

      
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/pearl.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>Pearl</Text>
          <Text style={styles.texto}>Terror/Drama</Text>
          <Text style={styles.texto}>140 minutos</Text>
          <Text style={styles.texto}>Sessão: 20h00</Text>
          <Text style={styles.esgotado}>Sessão esgotada</Text>
        </View>
      </View>

       
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/ruivinha.jpg')}
          style={styles.imagem}
        />
        <View style={styles.info}>
          <Text style={styles.nome}>I AM NOT OKAY WITH THIS</Text>
          <Text style={styles.texto}>Adolecente/Drama/Suspense</Text>
          <Text style={styles.texto}>1067 minutos</Text>
          <Text style={styles.texto}>Sessão: 20h00</Text>
          <Text style={styles.esgotado}>Sessão esgotada</Text>
        </View>
      </View>



    </ScrollView>
  );
}

const styles = StyleSheet.create({

  fundo: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },

  container: {
    backgroundColor: '#e90f0f',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    margin: 15,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },

  subtitulo: {
    fontSize: 14,
    color: '#000000',
    marginTop: 8,
    textAlign: 'center',
  },

  boasVindas: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginTop: 10,
  },

  destaque: {
    color: '#e90f0f',
    fontSize: 22,
    fontWeight: 'bold',
    margin: 20,
  },

  card: {
    backgroundColor: '#333333',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'row',
  },

  imagem: {
    width: 110,
    height: 160,
  },

  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },

  nome: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  texto: {
    color: '#dddddd',
    fontSize: 12,
    marginBottom: 5,
  },

  disponivel: {
    color: '#00cc66',
    fontWeight: 'bold',
    marginTop: 5,
    fontSize: 12,
  },

  esgotado: {
    color: '#ff3333',
    fontWeight: 'bold',
    marginTop: 5,
    fontSize: 12,
  },

});

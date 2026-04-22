import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function Tela1() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Como e essa vida com Jesus?</Text>

      <Image
        source={{ uri: 'https://via.placeholder.com/150' }}
        style={styles.imagem}
      />

      <Text>Bom, Jesus por si so ja e algo complexo, mas eu como jovem e pecador, sou cristão mas nao quer dizer que eu va ser uma
          pessoa perfeita.
          <br></br> 
          aos olhos da pessoas eu sou um ser perfeito, onde nao erra, porém o ser humano desde o principio foi falho,   
          entao por que eu nao seria? 
          <br></br>
          Mas devemos ser bom, obedecer nossos país e seguir nossos principios, leia biblia e confie nEle, que Ele o fará
      </Text>

      <Link href="/" asChild>
        <TouchableOpacity style={styles.botao}>
          <Text style={styles.texto}>Voltar para Home</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 22,
    marginBottom: 10,
  },
  imagem: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },
  botao: {
    marginTop: 20,
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 8,
  },
  texto: {
    color: '#fff',
  },
});
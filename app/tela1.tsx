import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function Tela1() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Filmes / Desenhos</Text>

      <Image
        source={{ uri: 'https://via.placeholder.com/150' }}
        style={styles.imagem}
      />

      <Text>Não sou tao fã de filmes, mas gosto de alguns, mas sempre fui pro lado nerd, pro lado mais geek desde novo</Text>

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
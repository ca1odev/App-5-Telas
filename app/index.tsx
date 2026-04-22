import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu App</Text>

      <Link href="/tela1" asChild>
        <TouchableOpacity style={styles.botao}>
          <Text style={styles.texto}>Filmes / Desenhos</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/tela2" asChild>
        <TouchableOpacity style={styles.botao}>
          <Text style={styles.texto}>Games And Me</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/tela3" asChild>
        <TouchableOpacity style={styles.botao}>
          <Text style={styles.texto}>Esportes</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/tela4" asChild>
        <TouchableOpacity style={styles.botao}>
          <Text style={styles.texto}>Rotina</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/tela5" asChild>
        <TouchableOpacity style={styles.botao}>
          <Text style={styles.texto}>Follower of Jesus</Text>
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
    fontSize: 24,
    marginBottom: 20,
  },
  botao: {
    backgroundColor: '#4CAF50',
    padding: 12,
    margin: 5,
    borderRadius: 8,
  },
  texto: {
    color: '#fff',
  },
});
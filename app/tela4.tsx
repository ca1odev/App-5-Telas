import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function Tela1() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Rotina</Text>

      <Image
        source={{ uri: 'https://via.placeholder.com/150' }}
        style={styles.imagem}
      />

      <Text>Acordo, Escola, Onibus, SENAI, SENAI, SENAI, Caminhada, Onibus, Centro, Onibus, Casa (Chegando 19:30)
      <br>
      </br>
            Acordo, Escola, Onibus, SENAI, SENAI, SENAI, Bicicleta, MUITO TEMPO DPS, Casa (Chegando 19:30)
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
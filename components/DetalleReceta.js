import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

// Props: nombre, foto, ingredientes (lista) y pasos (lista)
export default function DetalleReceta({ nombre, foto, ingredientes, pasos }) {
  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={styles.contenido}>
      <Image source={foto} style={styles.fotoGrande} />
      <Text style={styles.titulo}>{nombre.toUpperCase()}</Text>

      <View style={styles.caja}>
        <Text style={styles.subtitulo}>INGREDIENTES</Text>
        {ingredientes.map((ingrediente) => (
          <Text key={ingrediente} style={styles.texto}>
            • {ingrediente}
          </Text>
        ))}
      </View>

      <View style={styles.caja}>
        <Text style={[styles.subtitulo, styles.subtituloPreparacion]}>PREPARACIÓN</Text>
        {pasos.map((paso, indice) => (
          <Text key={paso} style={styles.texto}>
            {indice + 1}. {paso}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  fotoGrande: {
    width: '100%',
    height: 260,
    resizeMode: 'cover',
    borderRadius: 16,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#E65100',
  },
  caja: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFE0B2',
    borderRadius: 12,
    padding: 16,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E65100',
  },
  subtituloPreparacion: {
    color: '#2E7D32',
  },
  texto: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
  },
});

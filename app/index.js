import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

// Lista de recetas que se muestran en la pantalla de inicio
const recetas = [
  {
    nombre: 'Encebollado',
    foto: require('../assets/encebollado.png'),
    ruta: '/encebollado',
    tiempo: '45 min',
    porciones: '4 porciones',
    dificultad: 'Fácil',
  },
  {
    nombre: 'Lasaña',
    foto: require('../assets/lasana.png'),
    ruta: '/lasana',
    tiempo: '1 h 15 min',
    porciones: '6 porciones',
    dificultad: 'Media',
  },
  {
    nombre: 'Arroz con Pollo',
    foto: require('../assets/arroz.png'),
    ruta: '/arroz',
    tiempo: '1 h',
    porciones: '5 porciones',
    dificultad: 'Fácil',
  },
];

export default function Inicio() {
  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={styles.contenido}>
      {/* Banner de bienvenida */}
      <View style={styles.banner}>
        <Text style={styles.titulo}>RECETAS DE COCINA</Text>
        <Text style={styles.subtitulo}>Aprende a cocinar paso a paso</Text>
        <View style={styles.etiquetaBanner}>
          <Text style={styles.textoEtiquetaBanner}>🍽️ {recetas.length} recetas</Text>
        </View>
      </View>

      {/* map() crea una tarjeta por cada receta de la lista */}
      {recetas.map((receta) => (
        <View key={receta.nombre} style={styles.tarjeta}>
          <View style={styles.contenedorFoto}>
            <Image source={receta.foto} style={styles.foto} />
            {/* La dificultad se dibuja encima de la foto */}
            <View style={styles.insignia}>
              <Text style={styles.textoInsignia}>{receta.dificultad}</Text>
            </View>
          </View>

          <View style={styles.info}>
            <Text style={styles.nombre}>{receta.nombre}</Text>
            <View style={styles.datos}>
              <Text style={styles.dato}>⏱️ {receta.tiempo}</Text>
              <Text style={styles.dato}>👥 {receta.porciones}</Text>
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [styles.boton, pressed && styles.botonPresionado]}
            onPress={() => router.push(receta.ruta)}
          >
            <Text style={styles.textoBoton}>Ver Receta</Text>
          </Pressable>
        </View>
      ))}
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
    gap: 20,
  },
  banner: {
    backgroundColor: '#E65100',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#FFFFFF',
  },
  subtitulo: {
    fontSize: 15,
    textAlign: 'center',
    color: '#FFF3E0',
  },
  etiquetaBanner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  textoEtiquetaBanner: {
    color: '#E65100',
    fontSize: 14,
    fontWeight: 'bold',
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFE0B2',
    borderRadius: 16,
    padding: 12,
    gap: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  contenedorFoto: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  foto: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  insignia: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#E65100',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  textoInsignia: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  info: {
    gap: 6,
    alignItems: 'center',
  },
  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333333',
  },
  datos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  dato: {
    fontSize: 14,
    color: '#666666',
  },
  boton: {
    backgroundColor: '#E65100',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  botonPresionado: {
    opacity: 0.8,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

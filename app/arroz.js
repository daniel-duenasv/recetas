import DetalleReceta from '../components/DetalleReceta';

export default function Arroz() {
  return (
    <DetalleReceta
      nombre="Arroz con Pollo"
      foto={require('../assets/arroz.png')}
      ingredientes={[
        'Arroz',
        'Pollo',
        'Zanahoria',
        'Arvejas',
        'Cebolla',
        'Pimiento',
      ]}
      pasos={[
        'Cocinar y desmenuzar el pollo',
        'Preparar el refrito con las verduras',
        'Cocinar el arroz con el caldo del pollo',
        'Mezclar todo y servir',
      ]}
    />
  );
}
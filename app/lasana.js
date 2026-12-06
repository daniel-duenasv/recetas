import DetalleReceta from '../components/DetalleReceta';

export default function Lasana() {
  return (
    <DetalleReceta
      nombre="Lasaña"
      foto={require('../assets/lasana.png')}
      ingredientes={[
        'Láminas de pasta',
        'Carne molida',
        'Salsa de tomate',
        'Salsa bechamel',
        'Queso mozzarella',
      ]}
      pasos={[
        'Cocinar la carne con la salsa de tomate',
        'Armar capas de pasta, carne, bechamel y queso',
        'Hornear a 180 °C durante 30 minutos',
        'Dejar reposar y servir',
      ]}
    />
  );
}

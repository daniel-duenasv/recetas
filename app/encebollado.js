import DetalleReceta from '../components/DetalleReceta';

export default function Encebollado() {
  return (
    <DetalleReceta
      nombre="Encebollado"
      foto={require('../assets/encebollado.png')}
      ingredientes={[
        'Atún',
        'Yuca',
        'Cebolla',
        'Tomate',
        'Limón',
        'Cilantro',
      ]}
      pasos={[
        'Cocinar la yuca',
        'Preparar el refrito',
        'Agregar el atún',
        'Servir caliente',
      ]}
    />
  );
}
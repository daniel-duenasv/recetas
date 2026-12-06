import DetalleReceta from '../components/DetalleReceta';

export default function Encebollado() {
  return (
    <DetalleReceta
      nombre="Encebollado"
      foto={require('../assets/encebollado.png')}
      ingredientes={[
        'Albacora',
        'Yuca',
        'Cebolla',
        'Tomate',
        'Limón',
        'Cilantro',
      ]}
      pasos={[
        'Cocinar la yuca',
        'Preparar el refrito con cebolla, tomate y cilantro',
        'Agregar la albacora y mezclar',
        'Servir caliente',
      ]}
    />
  );
}

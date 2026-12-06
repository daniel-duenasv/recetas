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
        'Achiote',
        'Cilantro'
      ]}
      pasos={[
        'Cocinar y desmenuzar el pollo',
        'Preparar el refrito con la cebolla, pimiento, arvejas y zanahoria',
        'Cocinar el arroz con el caldo del pollo y achiote',
        'Mezclar el arroz con las verduras y el pollo desmenuzado ',
        'Decorar con cilantro y servir caliente',
      ]}
    />
  );
}

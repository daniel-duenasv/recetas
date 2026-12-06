import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#E65100' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Inicio' }} />
      <Stack.Screen name="encebollado" options={{ title: 'Encebollado' }} />
      <Stack.Screen name="lasana" options={{ title: 'Lasaña' }} />
      <Stack.Screen name="arroz" options={{ title: 'Arroz con Pollo' }} />
    </Stack>
  );
}

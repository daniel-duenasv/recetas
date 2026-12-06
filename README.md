# Recetas de Cocina

Aplicación móvil hecha con **React Native**, **Expo** y **Expo Router** que muestra recetas de cocina. La pantalla de inicio presenta una tarjeta por receta y, al pulsar **Ver Receta**, se abre el detalle con ingredientes y preparación.

## Recetas incluidas

- Encebollado
- Lasaña
- Arroz con Pollo

## Estructura del proyecto

```
recetas/
├── app/
│   ├── _layout.js        → navegación y barra superior
│   ├── index.js          → pantalla de inicio
│   ├── encebollado.js    → detalle de la receta
│   ├── lasana.js         → detalle de la receta
│   └── arroz.js          → detalle de la receta
├── components/
│   └── DetalleReceta.js  → diseño compartido del detalle
├── assets/               → imágenes de las recetas e íconos
├── app.json
└── package.json
```

## Requisitos

- [Node.js](https://nodejs.org/) (versión LTS)
- La app **Expo Go** instalada en tu celular (Play Store o App Store)
- Conexión a internet en la computadora y en el celular

## Instalación

Clona el repositorio, entra a la carpeta e instala las dependencias:

```bash
git clone <URL-DEL-REPOSITORIO>
cd recetas
npm install --legacy-peer-deps
```

> `--legacy-peer-deps` evita un error de versiones de React al instalar.

## Ejecutar con túnel (tunnel)

El túnel crea una conexión a través de internet. Sirve cuando el celular y la computadora **no están en la misma red wifi**, o cuando el firewall o SELinux (por ejemplo, en Fedora) bloquea el puerto local.

### 1. Instalar ngrok en el proyecto (solo la primera vez)

```bash
npm install --save-dev @expo/ngrok --legacy-peer-deps
```

Instálalo **dentro del proyecto**, sin `--global`. La instalación global falla en Linux por falta de permisos.

### 2. Iniciar la app

```bash
npx expo start -c --tunnel ngrok
```

- `-c` limpia la caché de Metro.
- `--tunnel ngrok` usa el túnel de ngrok.

### 3. Abrir en el celular

Cuando aparezca el código QR en la terminal:

- **Android:** abre **Expo Go** y escanea el QR.
- **iPhone:** escanea el QR con la cámara.

La primera carga por túnel puede tardar un poco.

## Ejecutar sin túnel

Si el celular y la computadora están en la misma red wifi y no hay bloqueos:

```bash
npx expo start -c
```

## Problemas comunes

| Problema | Solución |
|---|---|
| `ERESOLVE could not resolve` al instalar | Agrega `--legacy-peer-deps` al comando de `npm install` |
| Error al instalar `@expo/ngrok` de forma global | Instálalo en el proyecto con `npm install --save-dev @expo/ngrok --legacy-peer-deps` |
| El túnel no conecta | Revisa que la computadora y el celular tengan internet. Algunas redes, como las de universidades, bloquean los túneles |
| Los cambios no se ven | Reinicia con `npx expo start -c --tunnel ngrok` |
| Al pulsar **Ver Receta** aparece "Unmatched Route" | Revisa que la ruta de `router.push()` coincida con el nombre del archivo en `app/` |

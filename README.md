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

## Instalación

Clona el repositorio, entra a la carpeta e instala las dependencias:

```bash
git clone <URL-DEL-REPOSITORIO>
cd recetas
npm install --legacy-peer-deps
```

> `--legacy-peer-deps` evita un error de versiones de React al instalar.

## Ejecutar la app

Hay dos formas de iniciarla. Elige según tu red:

| Opción | Cuándo usarla |
|---|---|
| **A. Sin túnel** | El celular y la computadora están en la **misma red wifi** y nada bloquea la conexión. Es más rápida |
| **B. Con túnel** | Están en redes distintas, o el firewall o SELinux (por ejemplo, en Fedora) bloquea el puerto local |

### Opción A: sin túnel

```bash
npx expo start -c
```

1. Conecta el celular y la computadora a la **misma red wifi**.
2. Cuando aparezca el código QR en la terminal, escanéalo:
   - **Android:** abre **Expo Go** y escanea el QR.
   - **iPhone:** escanea el QR con la cámara.

Si Expo Go no conecta o se queda cargando, la red o el firewall pueden estar bloqueando el puerto 8081. En ese caso usa la opción B.

### Opción B: con túnel

El túnel crea una conexión a través de internet, así que no necesita que el celular y la computadora compartan red.

**1. Instalar ngrok en el proyecto (solo la primera vez)**

```bash
npm install --save-dev @expo/ngrok --legacy-peer-deps
```

Instálalo **dentro del proyecto**, sin `--global`. La instalación global falla en Linux por falta de permisos.

**2. Iniciar la app**

```bash
npx expo start -c --tunnel ngrok
```

- `-c` limpia la caché de Metro.
- `--tunnel ngrok` usa el túnel de ngrok.

**3. Abrir en el celular**

Escanea el código QR igual que en la opción A. La primera carga por túnel puede tardar un poco.

#  SENDRA — Aplicación móvil de senderismo

**Cada camino te acerca a una nueva cumbre.**

SENDRA es una aplicación móvil enfocada en el senderismo en Colombia. Permite descubrir rutas, consultar información para preparar recorridos, registrar caminatas y visualizar el progreso personal mediante estadísticas y logros.

##  Desarrolladora

**Katherin Duque Salazar .**

Proyecto académico de desarrollo de aplicaciones móviles.

## Prototipo

[Ver prototipo interactivo en Lovable](https://lovable.dev/projects/d95e8d81-0683-55e0-b7bc-4ca0c73667cd?magic_link=mc_876e3474-c630-4657-8481-f8cb61919a05)

##  Tecnologías

- React
- Ionic React
- TypeScript
- Sass / SCSS
- Capacitor
- Firebase Authentication
- Cloud Firestore
- Leaflet
- OpenStreetMap
- OpenTopoMap
- Capacitor Geolocation
- Capacitor Camera

##  Funcionalidades

### Exploración de rutas
- Catálogo de rutas de senderismo en Colombia.
- Información sobre ubicación, distancia, dificultad y desnivel.
- Visualización de recorridos mediante mapas.
- Galería comunitaria con fotografías de demostración.

### Autenticación
- Registro de usuarios.
- Inicio de sesión.
- Acceso a funcionalidades personalizadas.

### Registro de caminatas
- Seguimiento GPS.
- Cálculo de distancia recorrida.
- Control de tiempo.
- Inicio, pausa, reanudación y finalización de actividades.
- Almacenamiento del historial en Firestore.

### Cámara
- Captura de fotografías.
- Selección desde la galería del dispositivo.
- Vista previa temporal durante el registro de caminatas.

### Mi progreso
- Estadísticas de caminatas, kilómetros y desnivel.
- Historial de actividades.
- Actividades de preparación.
- Sistema de logros.
- Visualización ilustrativa del avance hacia la cumbre.

### Comunidad
- Comentarios asociados a las rutas.
- Actualización en tiempo real mediante Cloud Firestore.

### Perfil
- Información de usuario.
- Estadísticas personales.
- Historial de caminatas.
- Visualización de recorridos GPS.

## 🗂️ Estructura del proyecto

```text
src/
├── assets/
├── components/
│   ├── maps/
│   ├── navigation/
│   └── routes/
├── context/
├── data/
├── firebase/
├── hooks/
├── pages/
├── services/
└── theme/

android/
```

##  Backend y servicios

|       Servicio          |          Función          |
|
| Firebase Authentication | Autenticación de usuarios |
| Cloud Firestore         | Persistencia de datos     |
| Capacitor Geolocation   | GPS del dispositivo       |
| Capacitor Camera        | Cámara y galería          |
| Leaflet                 | Visualización de mapas    |
| OpenStreetMap / OpenTopoMap |   Cartografía         |

Los comentarios utilizan `onSnapshot` de Firestore para recibir actualizaciones en tiempo real.

## Instalación

### Requisitos
- Node.js 22 o superior.
- npm.
- Android Studio.
- Android SDK.

### Instalar dependencias

```
npm install
```

### Ejecutar en navegador

```
npm run dev
```

### Compilar

```
npm run build
```

### Sincronizar Android

```
npx cap sync android
```

### Abrir Android Studio

```
npx cap open android
```

##  Alcance del proyecto

SENDRA es un prototipo funcional que integra exploración de rutas, autenticación, mapas, seguimiento GPS, cámara, registro de caminatas, estadísticas, logros y comunicación en tiempo real.

Las fotografías de la galería comunitaria son contenido de demostración almacenado localmente. Las fotografías capturadas durante las caminatas se utilizan como vistas previas temporales y no se almacenan permanentemente en Firebase Storage.

## 🌿 Control de versiones

- **Repositorio:** [SENDRA — Proyecto Final](https://github.com/Salax-18/SENDRA---Proyecto-Final)
- **Rama principal:** `main`
- **Desarrolladora:** Katherin Duque S.
- **Modalidad:** desarrollo individual.

---

**SENDRA — Cada camino te acerca a una nueva cumbre.**

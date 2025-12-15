# 🚀 RezZ - La Próxima Generación de Video Corto

RezZ es una aplicación de redes sociales basada en videos verticales, diseñada para la visualización rápida y el entretenimiento.

Este repositorio contiene el código fuente de la aplicación móvil desarrollada con React Native y Expo.

---

## ✨ Características Principales (MVP)

* **Feed Vertical Deslizable:** Reproducción y pausa automáticas de videos al deslizar (como TikTok).
* **Interfaz de Usuario Inmersiva:** Experiencia de visualización a pantalla completa.
* **Autenticación Pendiente:** Próximamente integración con Firebase para registro y login.
* **Subida de Videos Pendiente:** Próximamente funcionalidad para grabar y subir contenido.

## 🛠️ Stack Tecnológico

| Componente | Tecnología | Propósito |
| :--- | :--- | :--- |
| **Frontend** | React Native (con Expo) | Desarrollo multiplataforma (iOS & Android). |
| **Video Playback** | `expo-av` | Manejo de la reproducción de video. |
| **Deslizamiento** | `react-native-pager-view` | Efecto de *swiping* vertical de pantalla completa. |
| **Backend** | Firebase (Planeado) | Autenticación, Base de Datos (Firestore) y Almacenamiento (Storage). |

## ⚙️ Cómo Ejecutar el Proyecto

1.  **Clonar el Repositorio:**
    ```bash
    git clone [https://aws.amazon.com/es/what-is/repo/](https://aws.amazon.com/es/what-is/repo/)
    cd RezZ
    ```
2.  **Instalar Dependencias:**
    ```bash
    npm install
    expo install expo-av react-native-pager-view
    ```
3.  **Ejecutar la Aplicación:**
    ```bash
    expo start
    ```
    Escanee el código QR con la aplicación **Expo Go** en su dispositivo móvil.

---

## 📝 Estado del Desarrollo

Actualmente estamos trabajando en el **Core Feed** (la reproducción y pausa automática). La siguiente fase es la integración con Firebase.

**Archivos Creados:** `App.js`, `src/screens/FeedScreen.js`, `src/components/VideoItem.js`.

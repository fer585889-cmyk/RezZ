// src/components/VideoItem.js

import React, { useRef, useEffect } from 'react';
import { 
    StyleSheet, 
    View, 
    Text, 
    Dimensions, 
    ActivityIndicator 
} from 'react-native';
import { Video } from 'expo-av';

// Obtener las dimensiones de la pantalla
const { width, height } = Dimensions.get('window');

// ⚠️ IMPORTANTE: Reemplace esta URL con una URL de video real para probar.
// Usamos un video de dominio público como ejemplo inicial.
const SAMPLE_VIDEO_URL = 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4';

/**
 * Componente que representa un único video en el feed.
 * Controla la reproducción basada en si es el video activo en la pantalla.
 */
const VideoItem = ({ id, username, description, activeVideoId }) => {
  const videoRef = useRef(null); // Referencia para controlar el componente Video
  
  // Lógica Clave: Reproducir/Pausar automáticamente al cambiar de video
  useEffect(() => {
    // Si el ID de este componente coincide con el ID del video activo:
    if (id === activeVideoId) {
      // 1. Intentar reproducir (playAsync)
      videoRef.current?.playAsync();
    } else {
      // 2. Si no es el activo, pausar y rebobinar al inicio (setPositionAsync(0))
      videoRef.current?.pauseAsync();
      videoRef.current?.setPositionAsync(0);
    }
    
    // Función de limpieza: pausa el video cuando el componente se desmonta o se actualiza
    return () => {
      videoRef.current?.pauseAsync();
    };

  }, [id, activeVideoId]); // Se re-ejecuta cuando cambian el ID o el video activo

  return (
    <View style={styles.videoContainer}>
      
      <Video
        ref={videoRef}
        style={styles.video}
        source={{ uri: SAMPLE_VIDEO_URL }}
        resizeMode="cover" // Cubrir toda la pantalla
        isLooping // Reproducir en bucle
        shouldPlay={false} // Inicialmente NO debe reproducirse, lo controlamos con useEffect
        useNativeControls={false} // Ocultar los controles de reproducción
        
        // Muestra un indicador de carga mientras el video se prepara
        // (En producción, esto se reemplazaría por una miniatura/thumbnail)
        videoItem={
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#fff" />
            </View>
        }
      />

      {/* Overlay de la Interfaz de Usuario (UI) */}
      <View style={styles.uiOverlay}>
        <Text style={styles.usernameText}>@{username}</Text>
        <Text style={styles.descriptionText}>{description}</Text>
        {/* Aquí irán los botones de Likes, Comentarios, etc. */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  videoContainer: {
    height: height,
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uiOverlay: {
    position: 'absolute',
    bottom: 50, // Separación del borde inferior
    left: 10,
    width: width - 80,
    zIndex: 10, // Asegura que la UI se muestre por encima del video
  },
  usernameText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  descriptionText: {
    color: '#fff',
    fontSize: 14,
  },
});

export default VideoItem;

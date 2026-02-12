import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Image, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const colorScheme = useColorScheme();

  // Color dinámico según el modo del sistema
  const textColor = colorScheme === 'dark' ? '#FFFFFF' : '#000000';
  const subtitleColor = colorScheme === 'dark' ? '#ffffff8c' : '#666666';

  return (
    <View style={styles.Container}>
      {/* Tu foto de perfil */}
      <Image
        source={require('@/assets/images/yarbis.png')}
        style={styles.Image} 
      />
      
      {/* Comentario requerido: Yarbis Beltre Mercedes 2022-0907 */}
      <ThemedText style={[styles.Title, { color: textColor }]}>
        Yarbis Beltre Mercedes
      </ThemedText>
      
      <ThemedText style={[styles.Subtitle, { color: subtitleColor }]}>
        Matrícula: 2022-0907
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    // Fondo sutil opcional para resaltar el contenido
    backgroundColor: 'transparent', 
  },
  Image: {
    width: 250,
    height: 350,
    resizeMode: 'cover',
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#0a7ea4', // Un borde para que resalte
  },
  Title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 25,
    textAlign: 'center',
  },
  Subtitle: {
    fontSize: 20,
    marginTop: 5,
    fontWeight: '500',
  }
});
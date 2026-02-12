import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';

export default function TabTwoScreen() {
  const [value, setValue] = useState("");
  const colorScheme = useColorScheme();

  // Yarbis Beltre Mercedes - 2022-0907
  const filas = [];
  if (value) {
    for (let i = 1; i <= 14; i++) {
      filas.push(`${value} x ${i} = ${parseFloat(value) * i}`);
    }
  }

  // Colores adaptativos
  const dynamicTextColor = colorScheme === 'dark' ? '#FFFFFF' : '#000000';
  const inputBorderColor = colorScheme === 'dark' ? '#444' : '#ccc';

  return (
    <ScrollView contentContainerStyle={styles.Container}>
      <ThemedText style={[styles.Title, { color: dynamicTextColor }]}>
        Tabla de Multiplicar
      </ThemedText>
      
      <TextInput
        style={[styles.Input, { color: dynamicTextColor, borderColor: inputBorderColor }]}
        placeholder="Ingrese un número"
        placeholderTextColor="#888"
        value={value}
        keyboardType="numeric" // Asegura que solo salga el teclado numérico
        onChangeText={setValue}
      />

      <View style={styles.TableContainer}>
        {filas.map((fila, index) => (
          <ThemedText key={index} style={styles.Text}>
            {fila}
          </ThemedText>
        ))}
      </View>
      
      {/* Matrícula: 2022-0907 */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  Container: {
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  Input: {
    width: '80%',
    height: 50,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 18,
  },
  TableContainer: {
    width: '100%',
    alignItems: 'center',
    padding: 10,
  },
  Text: {
    fontSize: 18,
    color: '#0a7ea4', // Color azul distintivo para los resultados
    marginVertical: 2,
    fontWeight: '500',
  }
});
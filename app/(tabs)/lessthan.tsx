import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme'; // Importamos el hook
import { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';

export default function Lessthan() {
    const colorScheme = useColorScheme();
    const [value1, setValue1] = useState("");
    const [value2, setValue2] = useState("");
    const [value3, setValue3] = useState("");

    // Yarbis Beltre Mercedes - 2022-0907
    const numeros = [parseFloat(value1) || 0, parseFloat(value2) || 0, parseFloat(value3) || 0];

    const menor = Math.min(...numeros);
    const mayor = Math.max(...numeros);
    const average = (numeros.reduce((a, b) => a + b, 0) / 3).toFixed(2);

    // Definimos colores dinámicos básicos para asegurar visibilidad
    const dynamicTextColor = colorScheme === 'dark' ? '#FFFFFF' : '#000000';
    const inputBorderColor = colorScheme === 'dark' ? '#444' : '#ccc';

    return (
        <ScrollView contentContainerStyle={styles.Container}>
            <ThemedText type="title" style={[styles.Title, { color: dynamicTextColor }]}>
                Cálculo de Números
            </ThemedText>
            
            <TextInput
                style={[styles.Input, { color: dynamicTextColor, borderColor: inputBorderColor }]}
                placeholder="Primer número"
                placeholderTextColor="#888"
                value={value1}
                keyboardType="numeric"
                onChangeText={setValue1}
            />
            <TextInput
                style={[styles.Input, { color: dynamicTextColor, borderColor: inputBorderColor }]}
                placeholder="Segundo número"
                placeholderTextColor="#888"
                value={value2}
                keyboardType="numeric"
                onChangeText={setValue2}
            />
            <TextInput
                style={[styles.Input, { color: dynamicTextColor, borderColor: inputBorderColor }]}
                placeholder="Tercer número"
                placeholderTextColor="#888"
                value={value3}
                keyboardType="numeric"
                onChangeText={setValue3}
            />

            <View style={styles.ResultBox}>
                <ThemedText style={styles.Subtitle}>Tus cálculos son:</ThemedText>
                {/* Matrícula: 2022-0907 */}
                <ThemedText style={styles.ResultText}>Menor: {menor}</ThemedText>
                <ThemedText style={styles.ResultText}>Mayor: {mayor}</ThemedText>
                <ThemedText style={styles.ResultText}>Promedio: {average}</ThemedText>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  Title: {
    fontSize: 28,
    marginBottom: 30,
    textAlign: 'center',
  },
  Input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  ResultBox: {
    marginTop: 20,
    alignItems: 'center',
    backgroundColor: '#f0f0f020', // Un fondo muy leve para resaltar
    padding: 20,
    borderRadius: 10,
    width: '100%',
  },
  Subtitle: {
    fontSize: 18,
    marginBottom: 10,
    opacity: 0.7,
  },
  ResultText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0a7ea4', // Un color azul que se ve bien en ambos modos
    marginTop: 5,
  }
});
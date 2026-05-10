import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, TextInputProps } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

// Definindo as propriedades que o componente pode receber
interface PasswordInputProps extends TextInputProps {
  // Você pode adicionar props extras se precisar, mas o TextInputProps já cobre quase tudo
}

export function PasswordInput({ style, ...rest }: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholderTextColor="#94A3B8"
        secureTextEntry={!isVisible}
        {...rest} // Passa todas as outras props (value, onChangeText, placeholder)
      />
      <TouchableOpacity 
        style={styles.iconContainer} 
        onPress={() => setIsVisible(!isVisible)}
        activeOpacity={0.7}
      >
        <MaterialIcons
          name={isVisible ? "visibility" : "visibility-off"}
          size={22}
          color='#94A3B8'
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1926',
    borderRadius: 100,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#2E2A3D',
    paddingHorizontal: 15,
    height: 56,
  },
  input: {
    flex: 1,
    color: '#FFF',
    fontSize: 16,
  },
  iconContainer: {
    marginLeft: 10,
    padding: 5,
  },
});
import React from 'react';
import { View, Text, Modal, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native';

interface SuccessModalProps {
  isVisible: boolean;
  type: 'success' | 'error'; // Define se é sucesso ou erro
  title: string;
  subtitle: string;
  onAnimationFinish: () => void;
}

const { width } = Dimensions.get('window');

export function FeedbackModal({ isVisible, type, title, subtitle, onAnimationFinish }: SuccessModalProps) {

  const handleFinish = () => {
    // Se for sucesso, espera 1.5s e fecha sozinho (UX fluida)
    if (type === 'success') {
      setTimeout(() => {
        onAnimationFinish();
      }, 1500);
    }
    // Se for erro, não faz nada aqui, o usuário fecha no botão
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <LottieView
            // Alterne entre Success.json e um Error.json que você tiver
            source={type === 'success' 
              ? require("../../../assets/animations/Success.json") 
              : require("../../../assets/animations/Error animation.json") 
            }
            autoPlay
            loop={false}
            speed={0.7}
            onAnimationFinish={handleFinish}
            style={styles.lottie}
          />
          
          <Text style={[
            styles.title, 
            { color: type === 'success' ? '#FFF' : '#FF5555' } // Título vermelho se for erro
          ]}>
            {title}
          </Text>
          
          <Text style={styles.subtitle}>{subtitle}</Text>

          {/* Botão de fechar manual apenas para ERROS */}
          {type === 'error' && (
            <TouchableOpacity 
              style={styles.closeButton} 
              onPress={onAnimationFinish}
            >
              <Text style={styles.closeButtonText}>Entendido</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: width * 0.8,
    backgroundColor: '#1E1B26',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  lottie: {
    width: 150,
    height: 150,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    marginTop: 8,
    textAlign: 'center',
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: 'rgba(255, 85, 85, 0.1)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FF5555',
  },
  closeButtonText: {
    color: '#FF5555',
    fontWeight: 'bold',
  }
});
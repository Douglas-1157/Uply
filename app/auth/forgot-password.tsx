import { router } from 'expo-router';
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AnimatedMeshGradient } from "../../src/components/animations/mesh/index";
import { styles } from "../../src/constants/styles/forgoutpassword/styles";
import { IMeshGradientColor } from "../../src/components/animations/mesh/types";

// Firebase e Componentes
import { sendPasswordResetEmail } from "firebase/auth";
import { FeedbackModal } from "../../src/components/animations";
import { auth } from "../../src/services/firebaseconfig";

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Controle do Modal
    const [modalVisible, setModalVisible] = useState(false);
    const [modalConfig, setModalConfig] = useState({
        type: 'success' as 'success' | 'error',
        title: '',
        subtitle: ''
    });

    const hexToRgb = (hex: string) => {
        const r = Math.pow(parseInt(hex.slice(1, 3), 16) / 255, 2.2);
        const g = Math.pow(parseInt(hex.slice(3, 5), 16) / 255, 2.2);
        const b = Math.pow(parseInt(hex.slice(5, 7), 16) / 255, 2.2);
        return { r, g, b, a: 1 };
    };

    const colors: IMeshGradientColor[] = [
        hexToRgb('#2E2A3D'), hexToRgb('#1C1926'), hexToRgb('#4A4458'),
        hexToRgb('#14121A'), hexToRgb('#3D374A'), hexToRgb('#0A090F'),
    ];

    const handleResetPassword = async () => {
        if (!email) {
            setModalConfig({
                type: 'error',
                title: 'E-mail necessário',
                subtitle: 'Digite seu e-mail para receber o link.'
            });
            setModalVisible(true);
            return;
        }

        setIsLoading(true);

        try {
            await sendPasswordResetEmail(auth, email);

            setModalConfig({
                type: 'success',
                title: 'E-mail enviado!',
                subtitle: 'Confira sua caixa de entrada e também a pasta de SPAM.'
            });
            setModalVisible(true);

        } catch (error: any) {
            let msg = "Não conseguimos enviar o e-mail.";
            if (error.code === 'auth/user-not-found') msg = "E-mail não cadastrado.";
            if (error.code === 'auth/invalid-email') msg = "O e-mail digitado é inválido.";

            setModalConfig({
                type: 'error',
                title: 'Erro',
                subtitle: msg
            });
            setModalVisible(true);
        } finally {
            setIsLoading(false);
        }
    };

    const handleModalClose = () => {
        setModalVisible(false);
        // Se deu certo, volta pro login
        if (modalConfig.type === 'success') {
            router.replace('/auth/login');
        }
    };

    return (
        <View style={styles.Container}>
            <StatusBar style={"light"} />

            <AnimatedMeshGradient
                colors={colors}
                animated={true}
                speed={2}
                performance={{ fpsLock: 60 }}
                style={styles.BackgroundGradient}
            />

            <View style={styles.Content}>
                <Text style={styles.Title}>ESQUECEU A SENHA?</Text>
                <Text style={styles.Subtitle}>Enviaremos um link de recuperação para o seu e-mail</Text>

                <View style={styles.Form}>
                    <TextInput
                        style={styles.Input}
                        placeholder="Email"
                        placeholderTextColor="#94A3B8"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        value={email}
                        onChangeText={setEmail}
                    />

                    <TouchableOpacity
                        style={styles.Button}
                        activeOpacity={0.8}
                        onPress={handleResetPassword}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator color="#000000" />
                        ) : (
                            <Text style={styles.ButtonText}>Enviar link</Text>
                        )}
                    </TouchableOpacity>

                    <View style={{ alignItems: 'center', marginTop: 20 }}>
                        <TouchableOpacity 
                            style={styles.SecondaryButton}
                            onPress={() => router.push('/auth/login')}
                        >
                            <Text style={styles.SecondaryButtonText}>Lembrou a senha?</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <FeedbackModal
                isVisible={modalVisible}
                type={modalConfig.type}
                title={modalConfig.title}
                subtitle={modalConfig.subtitle}
                onAnimationFinish={handleModalClose}
            />
        </View>
    );
}
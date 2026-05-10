import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: '#0A090F',
    },
    BackgroundGradient: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    ScrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    Content: {
        paddingHorizontal: 30,
    },
    Title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        letterSpacing: 4,
    },
    Subtitle: {
        fontSize: 16,
        color: '#94A3B8',
        textAlign: 'center',
        marginBottom: 40,
    },
    Form: {
        width: '100%',
    },
    Input: {
        backgroundColor: '#1C1926',
        color: '#FFFFFF',
        borderRadius: 100,
        paddingHorizontal: 16,
        height: 56,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#2E2A3D',
    },
    InputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1C1926',
        borderRadius: 100,
        borderWidth: 1,
        borderColor: '#2E2A3D',
        marginBottom: 24,
    },
    InputPassword: {
        flex: 1,
        height: 56,
        color: '#FFFFFF',
        paddingHorizontal: 16,
    },
    EyeIcon: {
        paddingHorizontal: 16,
    },
    Button: {
        backgroundColor: '#FFFFFF',
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    ButtonText: {
        color: '#0A090F',
        fontSize: 16,
        fontWeight: 'bold',
    },
    DividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 25,
    },
    Line: {
        flex: 1,
        height: 1,
        backgroundColor: '#2E2A3D',
    },
    DividerText: {
        color: '#94A3B8',
        paddingHorizontal: 12,
        fontSize: 14,
    },
    SocialRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginBottom: 30,
    },
    SocialButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#1C1926',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2E2A3D',
    },
    boxText: {
        alignItems: 'center',
        gap: 10,
    },
    SecondaryButton: {
        padding: 5,
    },
    SecondaryButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '500',
    },
    thirdButton: {
        padding: 5,
    },
    thirdButtonText: {
        color: '#ffffff',
        fontSize: 13,
    },
});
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
    Content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    AvatarWrapper: {
        alignSelf: 'center',
        marginBottom: 20,
        position: 'relative',
    },
    AvatarCircle: {
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: '#1C1926',
        borderWidth: 2,
        borderColor: '#4A4458',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    AvatarImage: {
        width: '100%',
        height: '100%',
    },
    LottieInsideCircle: {
        width: '130%', 
        height: '130%',
    },
    CameraBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#4A4458',
        width: 34,
        height: 34,
        borderRadius: 17,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#14121A', 
    },
    Title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
    },
    Subtitle: {
        fontSize: 16,
        color: '#94A3B8',
        textAlign: 'center',
        marginBottom: 30,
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
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#2E2A3D',
        marginBottom: 16,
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
        marginBottom: 20,
    },
    ButtonText: {
        color: '#0A090F',
        fontSize: 16,
        fontWeight: 'bold',
    },
    boxText: {
        alignItems: 'center',
    },
    SecondaryButton: {
        padding: 10,
    },
    SecondaryButtonText: {
        color: '#ffffff',
        fontSize: 14,
    },

});
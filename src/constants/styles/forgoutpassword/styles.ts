import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        //backgroundColor: '#000',
    },
    BackgroundGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: -1,
    },
    Content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    Title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#FFFFFF',
        letterSpacing: -1,
        textAlign: 'center',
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
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 100,
        padding: 16,
        color: '#FFFFFF',
        fontSize: 16,
        marginBottom: 16,
    },
    Button: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 18,
        alignItems: 'center',
        marginTop: 10,
    },
    ButtonText: {
        color: '#000000',
        fontSize: 16,
        fontWeight: 'bold',
    },
    SecondaryButton: {
        marginTop: 20,
        alignItems: 'center',

    },
    SecondaryButtonText: {
        color: '#ffffff',
        fontSize: 14,
        alignItems: 'center',
        justifyContent: 'center'
    },


});
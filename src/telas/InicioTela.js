import {View, Text, StyleSheet} from 'react-native';

export default function TelaInicio() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>🏠</Text>
            <Text style={styles.text}>Tela de Inicio</Text>
            <Text style={styles.subtitle}>Bem-Vindo ao nosso app Escolar!</Text>
            <Text style={styles.proposta}>Um app feito para organizar a área de tarefas de um sistema escolar </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f4ff',
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    emoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    text: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2608ce',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: '#333',
        marginTop: 8,
        textAlign: 'center',
        fontWeight: '500',
    },
    proposta: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginTop: 10,
    }
})
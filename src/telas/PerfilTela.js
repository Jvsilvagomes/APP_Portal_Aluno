import { View, Text, StyleSheet } from 'react-native'

export default function PerfilTela() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Perfil do Aluno</Text>
            <Text style={styles.title}>João Victor</Text>
            <Text style={styles.curso}>Desenvolvimento de Sistemas</Text>
            <Text style={styles.turma}>2TDS1.</Text>
            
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
    title: {
        fontSize: 28,
        marginBottom: 12,
    },
    text: {
        fontSize: 38,
        fontWeight: 'bold',
        color: '#2608ce',
        textAlign: 'center',
    },
    turma: {
        fontSize: 18,
        color: '#333',
        marginTop: 8,
        textAlign: 'center',
        fontWeight: '500',
    },
    curso: {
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
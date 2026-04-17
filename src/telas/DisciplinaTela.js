import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function DisciplinaTela() {
    const disciplinas = [
        'Matemática',
        'Português',
        'Banco de Dados',
        'React Native'
    ];

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.emoji}>📚</Text>
                <Text style={styles.text}>Disciplinas</Text>
            </View>
            <View style={styles.listContainer}>
                {disciplinas.map((disciplina, index) => (
                    <View key={index} style={styles.card}>
                        <Text style={styles.disciplinaText}>{disciplina}</Text>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
        padding: 16,
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 16,
    },
    emoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    text: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2608ce',
    },
    listContainer: {
        gap: 12,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    disciplinaText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2608ce',
    },
});
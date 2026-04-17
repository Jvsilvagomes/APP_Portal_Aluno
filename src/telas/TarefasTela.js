import { View, Text, StyleSheet, ScrollView } from 'react-native';

const tarefas = [
    {
        id: 1,
        title: 'Fazer o livro da vida',
        description: 'Fazer o livro da sua vida proposta pela professora Ivonete'
    },
    {
        id: 2,
        title: 'Estudar para a prova de Física',
        description: 'Revisar os conteúdos de argumentação e interpretação de texto para a prova da semana.'
    },
    {
        id: 3,
        title: 'Terminar a atividade de backend',
        description: 'Fazer toda a parte do deploy no render'
    },
    {
        id: 4,
        title: 'Projeto de Documentação',
        description: 'Fazer os templates de documentação de projetos'
    }
];

export default function TarefasTelas() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={styles.emoji}>📝</Text>
                <Text style={styles.text}>Tarefas</Text>
                <Text style={styles.subtitle}>Suas atividades pendentes</Text>
            </View>

            {tarefas.map((tarefa) => (
                <View key={tarefa.id} style={styles.card}>
                    <Text style={styles.cardTitle}>{tarefa.title}</Text>
                    <Text style={styles.cardDesc}>{tarefa.description}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 24,
        backgroundColor: '#f0f4ff',
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
        marginTop: 16,
    },
    emoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    text: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e40af',
    },
    subtitle: {
        fontSize: 16,
        color: '#64748b',
        marginTop: 8,
    },
    card: {
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 12,
        marginBottom: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#1e40af',
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1e40af',
        marginBottom: 6,
    },
    cardDesc: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 20,
    },
});
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function TarefasScreen() {
    const tarefas = [
        {
            id: 1,
            titulo: 'Entregar atividade de lógica',
            descricao: 'Completar exercícios de lógica de programação até sexta-feira.'
        },
        {
            id: 2,
            titulo: 'Revisar navegação',
            descricao: 'Verificar fluxo de navegação entre telas da aplicação.'
        },
        {
            id: 3,
            titulo: 'Corrigir bugs no login',
            descricao: 'Resolver problemas de autenticação e validação de formulário.'
        }
    ];

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>📋 Minhas Tarefas</Text>
            {tarefas.map((tarefa) => (
                <View key={tarefa.id} style={styles.card}>
                    <Text style={styles.tarefaTitulo}>{tarefa.titulo}</Text>
                    <Text style={styles.tarefaDescricao}>{tarefa.descricao}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f0f0',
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
});
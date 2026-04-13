import { View, Text, StyleSheet } from 'react-native'

export default function HomeScreen() {
    return (
  <>
        <View> 
           <Text style={styles.title}>Portal do aluno</Text> 
        </View>
        <View style={styles.container}>
            <Text style={styles.emoji}>🎓</Text>
            <Text style={styles.text}>Bem-vindo à Tela Inicial</Text>
            <Text style={styles.subtitle}>Seu portal acadêmico para acompanhar notas, horários e comunicados da instituição </Text>
        </View>
        
        </>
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
        marginTop: 20,
        textAlign: 'center',
        paddingHorizontal: 30,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1e40af',
        textAlign: 'center',
        marginVertical: 20,
    }
});
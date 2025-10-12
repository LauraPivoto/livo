import { View, Text, FlatList, StyleSheet } from "react-native";

const posts = [
    {
        id: '1',
        title: 'Adorando o livro',
        subtitle: 'Fulano está lendo Harry Potter e ...',
    },
    {
        id: '2',
        title: 'Odiando essa parte da história',
        subtitle: 'Ciclano está lendo Percy Jackson...',
    },
];

function PostItem({ title, subtitle }: { title: string, subtitle: string }) {
    return (
        <View style={styles.card}>
            <View style={styles.avatar} />
            <View style={{ flex: 1 }}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
        </View>
    );
}

export default function PostList() {
    return (
        <FlatList
            data={posts}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
                <PostItem title={item.title} subtitle={item.subtitle} />
            )}
            contentContainerStyle={{ alignItems: 'center', width: '95%', paddingVertical: 16 }}
            showsVerticalScrollIndicator={false}
        />
    );
}

const styles = StyleSheet.create({
    card: {
        width: '95%',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#bbb',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        gap: 16,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#ddd',
        borderWidth: 1,
        borderColor: '#aaa',
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 2,
    },
    subtitle: {
        color: '#444',
        fontSize: 14,
    },
});
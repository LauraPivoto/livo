import { Image, View, Text, Touchable, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import LivroList from "@/app/components/books-list";

export default function HomeScreen() {
    const [modalVisible, setModalVisible] = useState(false);
    const router = useRouter();

    return (
        <View
            style={{
                backgroundColor: '#FFF2EB', width: '100%', height: '100%', flexDirection: 'column', gap: 10
            }}
        >
            <View>
                <Text style={{ marginLeft: '5%', marginTop: '10%', color: '#8D3E3E', fontWeight: 'bold', fontSize: 18 }}>Sua estante:</Text>

                <LivroList />
            </View>



        </View >
    );
}

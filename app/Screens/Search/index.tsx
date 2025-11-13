import { View, Text, } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import Search from "@/app/components/search";

export default function SearchView() {
    const [modalVisible, setModalVisible] = useState(false);
    const router = useRouter();

    return (
        <View
            style={{
                backgroundColor: '#FFF2EB', width: '100%', height: '100%', flexDirection: 'column', gap: 10
            }}
        >
            <View testID="search-component">
                <Text style={{ marginLeft: '5%', marginTop: '10%', color: '#8D3E3E', fontWeight: 'bold', fontSize: 18 }}>Sua ofensiva essa semana:</Text>
                <Search />
            </View>

        </View >
    );
}

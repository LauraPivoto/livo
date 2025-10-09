import { Image, View, Text, Touchable, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Feed() {
    const router = useRouter();

    return (
        <View
            style={{
                backgroundColor: '#FFF2EB', width: '100%', height: '100%', flexDirection: 'column', alignItems: 'center', gap: 20
            }}
        >

        </View >
    );
}

import { Image, View, Text, Touchable, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import CustomInput from "@/app/components/input";
import LoginSuccess from "@/app/components/login-sucess-modal";

export default function HomeScreen() {
    const [modalVisible, setModalVisible] = useState(false);
    const router = useRouter();

    return (
        <View
            style={{
                backgroundColor: '#FFF2EB', width: '100%', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10
            }}
        >

        </View >
    );
}

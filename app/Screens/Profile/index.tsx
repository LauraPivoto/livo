import { Image, View, Text, Touchable, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import CustomInput from "@/app/components/input";
import LoginSuccess from "@/app/components/login-sucess-modal";

export default function Profile() {
    const [modalVisible, setModalVisible] = useState(false);
    const router = useRouter();

    return (
        <View
            style={{
                backgroundColor: '#FFF2EB', width: '100%', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10
            }}
        >

            <View style={{ flexDirection: 'column', alignContent: 'center', justifyContent: 'center' }}>
                <Text style={{ marginTop: '10%', color: '#8D3E3E', fontWeight: 'bold', fontSize: 18 }}>Seu perfil:</Text>

            </View>

            <Image testID="profile-image"
                source={require('../../../assets/images/user.png')
                }
                style={{ width: 200, height: 200, marginTop: 2 }}
            />

            <Text>Olá eu sou a Laura!</Text>

            <View style={{ width: '90%', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', borderRadius: 10, flexDirection: 'row', gap: '10%', paddingVertical: '5%' }}   >
                <View style={{ flexDirection: 'column', alignItems: 'center' }}>
                    <Text style={{ color: '#8D3E3E', fontWeight: 'bold' }}>10</Text>
                    <Text>Amigos</Text>
                </View>
                <View style={{ flexDirection: 'column', alignItems: 'center' }}>
                    <Text style={{ color: '#8D3E3E', fontWeight: 'bold' }}>10</Text>
                    <Text>Opiniões</Text>
                </View>
                <View style={{ flexDirection: 'column', alignItems: 'center' }}>
                    <Text style={{ color: '#8D3E3E', fontWeight: 'bold' }}>100</Text>
                    <Text>Livros lidos</Text>
                </View>
            </View>

            <Text>Leu recentemente:</Text>

            <View style={{ width: '90%', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 10, flexDirection: 'row', gap: 20 }}>
                <Image testID="book-image"
                    source={require('../../../assets/images/the-revels.png')
                    }
                    style={{ width: 90, height: 140, marginTop: 2 }}
                />
                <Image testID="book-image"
                    source={require('../../../assets/images/paulo-freire.png')
                    }
                    style={{ width: 90, height: 140, marginTop: 2 }}
                />
                <Image testID="book-image"
                    source={require('../../../assets/images/vergonha.png')
                    }
                    style={{ width: 90, height: 140, marginTop: 2 }}
                />
            </View>

        </View >
    );
}

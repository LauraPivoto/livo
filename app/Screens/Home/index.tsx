import { Image, View, Text, Touchable, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import CustomInput from "@/app/components/input";
import LoginSuccess from "@/app/components/login-sucess-modal";
import WriteNewPost from "@/app/components/newPost";
import PostList from "@/app/components/postItem";

export default function HomeScreen() {
    const [modalVisible, setModalVisible] = useState(false);
    const router = useRouter();

    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const redCheckIndexes = [5, 6];
    const todayIndex = new Date().getDay();

    return (
        <View
            style={{
                backgroundColor: '#FFF2EB', width: '100%', height: '100%', flexDirection: 'column', gap: 10
            }}
        >
            <View>
                <Text style={{ marginLeft: '5%', marginTop: '10%', color: '#8D3E3E', fontWeight: 'bold', fontSize: 18 }}>Sua ofensiva essa semana:</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: '2%' }}>
                    <View style={{
                        backgroundColor: 'white',
                        width: '80%',
                        borderRadius: 5,
                        marginLeft: '2%',
                        marginTop: '2%',
                        paddingHorizontal: 10,
                        justifyContent: 'center',
                    }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            {days.map((day, idx) => (
                                <View
                                    key={day}
                                    style={{
                                        alignItems: 'center',
                                        flex: 1,
                                        borderWidth: idx === todayIndex ? 1 : 0,
                                        borderColor: idx === todayIndex ? '#000000ff' : 'transparent',
                                        borderRadius: 5,
                                        paddingVertical: 8,
                                    }}
                                >
                                    <Text style={{ fontSize: 15, color: '#8D3E3E', textAlign: 'center' }}>{day}</Text>
                                    <Image
                                        source={
                                            redCheckIndexes.includes(idx)
                                                ? require('../../../assets/images/clock.png')
                                                : require('../../../assets/images/checked.png')
                                        }
                                        style={{ width: 20, height: 20, marginTop: 2 }}
                                    />
                                </View>
                            ))}
                        </View>
                    </View>
                    <View style={{ flexDirection: 'column', alignItems: 'center', width: '15%', paddingTop: 10 }}>
                        <Image style={{ width: 30, height: 30 }} source={require("../../../assets/images/thumbs-up.png")}></Image>
                        <Text style={{ fontSize: 10, textAlign: 'center' }}>Muito bom!</Text>
                    </View>
                </View>
            </View>

            <View style={{ width: '100%', height: '100%', backgroundColor: 'white', marginTop: '5%', alignContent: 'center', alignItems: 'center', borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: '5%' }}>
                <WriteNewPost />
                <PostList />
            </View>


        </View >
    );
}

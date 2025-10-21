import { Image, View, Text, Touchable, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import CustomInput from "@/app/components/input";
import LoginSuccess from "@/app/components/login-sucess-modal";

export default function Offensive() {
    const router = useRouter();

    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const redCheckIndexes = [5, 6];
    const todayIndex = new Date().getDay();

    return (
        <View
            style={{
                backgroundColor: '#FFF2EB', width: '100%', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10
            }}
        >

            <View>
                <Text style={{ marginLeft: '5%', marginTop: '10%', color: '#8D3E3E', fontWeight: 'bold', fontSize: 18 }}>Melhore seu hábito de leitura:</Text>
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

            <TouchableOpacity style={{ width: '60%', justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ width: '100%', marginHorizontal: 10, marginVertical: '5%', backgroundColor: '#8D3E3E', alignContent: 'center', alignItems: 'center', padding: 15, borderRadius: 10 }}>
                    <Text style={{ color: 'white' }}>Definir meta diária</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={{ width: '60%', justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ width: '100%', marginHorizontal: 10, marginVertical: '5%', backgroundColor: '#8D3E3E', alignContent: 'center', alignItems: 'center', padding: 15, borderRadius: 10 }}>
                    <Text style={{ color: 'white' }}>Escolher horário para ler</Text>
                </View>
            </TouchableOpacity>

            <Text style={{ color: '#8D3E3E', fontWeight: 'bold', fontSize: 15, alignSelf: 'flex-start', marginLeft: '5%' }}>De acordo com os seus hábitos:</Text>

            <ScrollView style={{ width: '100%', height: '40%', gap: 10 }} contentContainerStyle={{ alignItems: 'center', gap: 10 }}>

                <View style={{ width: '90%', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 10, flexDirection: 'row' }}>
                    <Text>Você gosta de ler a noite</Text>
                    <Image
                        source={require('../../../assets/images/night.png')}
                        style={{ width: 40, height: 40, marginTop: 2 }}
                    />

                </View>
                <View style={{ width: '90%', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 10, flexDirection: 'row' }}>
                    <Text>Você lê 40 minutos por dia</Text>
                    <Image
                        source={require('../../../assets/images/clock.png')}
                        style={{ width: 40, height: 40, marginTop: 2 }}
                    />

                </View>
                <View style={{ width: '90%', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 10, flexDirection: 'row' }}>
                    <Text>Você gosta de livros de terror</Text>
                    <Image
                        source={require('../../../assets/images/icons8-horror-94.png')}
                        style={{ width: 40, height: 40, marginTop: 2 }}
                    />

                </View>
                <View style={{ width: '90%', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 10, flexDirection: 'row' }}>
                    <Text>Você lê 1 livro por semana</Text>
                    <Image
                        source={require('../../../assets/images/bookcaseColor.png')}
                        style={{ width: 40, height: 40, marginTop: 2 }}
                    />

                </View>
            </ScrollView>
        </View >
    );
}

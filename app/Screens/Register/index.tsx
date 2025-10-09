import { Image, View, Text, Touchable, TouchableOpacity } from "react-native";
import CustomInput from "../../components/input";
import { useRouter } from "expo-router";

export default function Register() {
    const router = useRouter();
    return (
        <View
            style={{
                backgroundColor: '#FFF2EB', width: '100%', height: '100%', flexDirection: 'column', alignItems: 'center', gap: 20
            }}
        >
            <Image
                source={require("../../../assets/images/stack-of-books.png")}
                style={{ width: 100, height: 100, marginTop: '15%' }}
            />
            <Text style={{ fontSize: 20, marginBottom: 20 }}>Livo</Text>
            <View style={{
                backgroundColor: 'white', gap: 10, flexDirection: 'column', width: '90%', alignItems: 'center', padding: 10, borderRadius: 10,
                elevation: 5,
            }}>
                <Text style={{ fontSize: 15, margin: 15 }}>Crie sua conta</Text>
                <CustomInput placeholder={"Nome de usuário"} icon={require("../../../assets/images/profile.png")} ></CustomInput>
                <CustomInput placeholder={"Email"} icon={require("../../../assets/images/email.png")} ></CustomInput>
                <CustomInput placeholder={"Senha"} icon={require("../../../assets/images/lock.png")} ></CustomInput>
                <CustomInput placeholder={"Confirme sua senha"} icon={require("../../../assets/images/lock.png")} ></CustomInput>
                <TouchableOpacity style={{ alignSelf: 'flex-end', marginTop: 5 }}>
                </TouchableOpacity>
                <View style={{ width: '100%', marginHorizontal: 10, marginVertical: '5%', backgroundColor: '#8D3E3E', alignContent: 'center', alignItems: 'center', padding: 15, borderRadius: 10 }}>
                    <TouchableOpacity>
                        <Text style={{ color: 'white' }}>Criar conta</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View >
                <TouchableOpacity onPress={() => router.push("../")} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ marginTop: '5%' }}>Já tem uma conta?</Text>
                    <Text style={{ marginTop: '5%', fontWeight: 'bold', marginLeft: '1%' }}>Entrar</Text>
                </TouchableOpacity>
            </View>
        </View >
    );
}

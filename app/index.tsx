import { Image, View, Text, Touchable, TouchableOpacity } from "react-native";
import CustomInput from "./components/input";
import { useRouter } from "expo-router";
import { useState } from "react";
import LoginSuccess from "./components/login-sucess-modal";

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  return (
    <View
      style={{
        backgroundColor: '#FFF2EB', width: '100%', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10
      }}
    >
      <Image
        source={require("../assets/images/stack-of-books.png")}
        style={{ width: 150, height: 150 }}
      />
      <Text style={{ fontSize: 30, marginBottom: 20 }}>Livo</Text>
      <View style={{
        backgroundColor: 'white', gap: 2, flexDirection: 'column', width: '90%', alignItems: 'center', padding: 10, borderRadius: 10,
        elevation: 5,
      }}>
        <Text style={{ fontSize: 20, marginBottom: 5 }}>Olá</Text>
        <Text style={{ fontSize: 15, marginBottom: 5 }}>Entre com sua conta</Text>
        <CustomInput placeholder={"Nome de usuário"} icon={require("../assets/images/profile.png")} ></CustomInput>
        <CustomInput placeholder={"Senha"} icon={require("../assets/images/lock.png")} ></CustomInput>
        <TouchableOpacity style={{ alignSelf: 'flex-end', marginTop: 5 }}>
          <Text style={{ color: '#ca2222ff', fontSize: 12 }}>
            Esqueci minha senha
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={{ width: '100%', justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: '100%', marginHorizontal: 10, marginVertical: '5%', backgroundColor: '#8D3E3E', alignContent: 'center', alignItems: 'center', padding: 15, borderRadius: 10 }}>
            <Text style={{ color: 'white' }}>Entrar</Text>
          </View>
        </TouchableOpacity>
      </View>
      <View >
        <TouchableOpacity onPress={() => router.push("../Register")} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ marginTop: '10%' }}>Não tem uma conta?</Text>
          <Text style={{ marginTop: '10%', fontWeight: 'bold', marginLeft: '1%' }}>Crie uma</Text>
        </TouchableOpacity>
      </View>
      <LoginSuccess visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View >
  );
}

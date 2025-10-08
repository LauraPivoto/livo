import { Image, View, Text, Touchable, TouchableOpacity } from "react-native";
import CustomInput from "./components/input";

export default function HomeScreen() {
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
      <View style={{ backgroundColor: 'white', gap: 2, flexDirection: 'column', width: '80%', alignItems: 'center', padding: 10, borderRadius: 10 }}>
        <Text style={{ fontSize: 20, marginBottom: 5 }}>Olá</Text>
        <Text style={{ fontSize: 15, marginBottom: 5 }}>Entre com sua conta</Text>
        <CustomInput placeholder={"Nome de usuário"} icon={require("../assets/images/profile.png")} ></CustomInput>
        <CustomInput placeholder={"Senha"} icon={require("../assets/images/lock.png")} ></CustomInput>
        <Text style={{ alignSelf: 'flex-end', color: '#ca2222ff', marginTop: 5, fontSize: 12 }}>
          Esqueci minha senha
        </Text>
        <View style={{ width: '100%', margin: 10, backgroundColor: '#8D3E3E', alignContent: 'center', alignItems: 'center', padding: 15, borderRadius: 10 }}>
          <TouchableOpacity>
            <Text style={{ color: 'white' }}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text>Não tem uma conta? Crie uma</Text>
    </View>
  );
}

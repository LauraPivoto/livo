import { Stack } from "expo-router";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function RootLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        header: () => (
          <View
            style={{
              width: '100%',
              height: 60,
              backgroundColor: '#8D3E3E',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 15,
            }}
          >
            <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>Meu App</Text>

            <TouchableOpacity onPress={() => router.push("../Feed")}>
              <Image
                source={require('../../assets/images/profile.png')}
                style={{ width: 30, height: 30 }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("../Feed")}>
              <Image
                source={require('../../assets/images/profile.png')}
                style={{ width: 30, height: 30 }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("../Feed")}>
              <Image
                source={require('../../assets/images/profile.png')}
                style={{ width: 30, height: 30 }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("../Feed")}>
              <Image
                source={require('../../assets/images/profile.png')}
                style={{ width: 30, height: 30 }}
              />
            </TouchableOpacity>
          </View>
        ),
        headerShown: true, // necessário para mostrar o header custom
      }}
    />
  );
}

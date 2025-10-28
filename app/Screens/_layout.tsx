import { Stack, useRouter, usePathname } from "expo-router";
import { View, Image, TouchableOpacity, Text, SafeAreaView } from "react-native";

export default function RootLayout() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />

      {/* Barra inferior */}
      <SafeAreaView
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 90,
          backgroundColor: "#8D3E3E",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-around",
          paddingHorizontal: 20,
          paddingTop: 8,
        }}
      >
        {/* Home */}
        <TouchableOpacity onPress={() => router.push("/Screens/Home")}>
          <View style={{ alignItems: "center" }}>
            <Image
              source={
                pathname === "/Screens/Home"
                  ? require("../../assets/images/houseColor.png")
                  : require("../../assets/images/houseWhite.png")
              }
              style={{ width: 36, height: 36 }}
            />
            <Text style={{ marginTop: 4, fontSize: 12, color: pathname === "/Screens/Home" ? "#fff" : "rgba(255,255,255,0.8)" }}>
              Início
            </Text>
          </View>
        </TouchableOpacity>

        {/* BookCase */}
        <TouchableOpacity onPress={() => router.push("/Screens/BookCase")}>
          <View style={{ alignItems: "center" }}>
            <Image
              source={
                pathname === "/Screens/BookCase" || pathname === "/Screens/ReadBook"
                  ? require("../../assets/images/bookcaseColor.png")
                  : require("../../assets/images/bookCaseWhite.png")
              }
              style={{ width: 36, height: 36 }}
            />
            <Text style={{ marginTop: 4, fontSize: 12, color: (pathname === "/Screens/BookCase" || pathname === "/Screens/ReadBook") ? "#fff" : "rgba(255,255,255,0.8)" }}>
              Biblioteca
            </Text>
          </View>
        </TouchableOpacity>

        {/* Search */}
        <TouchableOpacity onPress={() => router.push("/Screens/Search")}>
          <View style={{ alignItems: "center" }}>
            <Image
              source={
                pathname === "/Screens/Search"
                  ? require("../../assets/images/lupaColor.png")
                  : require("../../assets/images/lupaWhite.png")
              }
              style={{ width: 36, height: 36 }}
            />
            <Text style={{ marginTop: 4, fontSize: 12, color: pathname === "/Screens/Search" ? "#fff" : "rgba(255,255,255,0.8)" }}>
              Buscar
            </Text>
          </View>
        </TouchableOpacity>

        {/* Ofensive */}
        <TouchableOpacity onPress={() => router.push("/Screens/Ofensive")}>
          <View style={{ alignItems: "center" }}>
            <Image
              source={
                pathname === "/Screens/Ofensive"
                  ? require("../../assets/images/CalendarColor.png")
                  : require("../../assets/images/CalendarWhite.png")
              }
              style={{ width: 36, height: 36 }}
            />
            <Text style={{ marginTop: 4, fontSize: 12, color: pathname === "/Screens/Ofensive" ? "#fff" : "rgba(255,255,255,0.8)" }}>
              Ofensiva
            </Text>
          </View>
        </TouchableOpacity>

        {/* Profile */}
        <TouchableOpacity onPress={() => router.push("/Screens/Profile")}>
          <View style={{ alignItems: "center" }}>
            <Image
              source={
                pathname === "/Screens/Profile"
                  ? require("../../assets/images/profileColor.png")
                  : require("../../assets/images/profileWhite.png")
              }
              style={{ width: 30, height: 30 }}
            />
            <Text style={{ marginTop: 4, fontSize: 12, color: pathname === "/Screens/Profile" ? "#fff" : "rgba(255,255,255,0.8)" }}>
              Perfil
            </Text>
          </View>
        </TouchableOpacity>
      </SafeAreaView>
    </>
  );
}

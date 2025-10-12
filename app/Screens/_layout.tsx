import { Stack, useRouter, usePathname } from "expo-router";
import { View, Image, TouchableOpacity } from "react-native";

export default function RootLayout() {
  const router = useRouter();
  const pathname = usePathname();
  console.log("Current pathname:", pathname);

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />

      {/* Barra inferior */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 80,
          backgroundColor: "#8D3E3E",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-around",
          paddingHorizontal: 20,
        }}
      >
        {/* Home */}
        <TouchableOpacity onPress={() => router.push("../Screens/Home")}>
          <Image
            source={
              pathname === "/Screens/Home"
                ? require("../../assets/images/houseColor.png") // ícone ativo
                : require("../../assets/images/houseWhite.png") // ícone normal
            }
            style={{ width: 40, height: 40, marginBottom: '60%' }}
          />
        </TouchableOpacity>

        {/* BookCase */}
        <TouchableOpacity onPress={() => router.push("../Screens/BookCase")}>
          <Image
            source={
              pathname === "/Screens/BookCase"
                ? require("../../assets/images/bookcaseColor.png")
                : require("../../assets/images/bookCaseWhite.png")
            }
            style={{ width: 40, height: 40, marginBottom: '60%' }}
          />
        </TouchableOpacity>

        {/* Search */}
        <TouchableOpacity onPress={() => router.push("../Screens/Search")}>
          <Image
            source={
              pathname === "/Screens/Search"
                ? require("../../assets/images/lupaColor.png")
                : require("../../assets/images/lupaWhite.png")
            }
            style={{ width: 40, height: 40, marginBottom: '60%' }}
          />
        </TouchableOpacity>

        {/* Ofensive */}
        <TouchableOpacity onPress={() => router.push("../Screens/Ofensive")}>
          <Image
            source={
              pathname === "/Screens/Ofensive"
                ? require("../../assets/images/CalendarColor.png")
                : require("../../assets/images/CalendarWhite.png")
            }
            style={{ width: 40, height: 40, marginBottom: '60%' }}
          />
        </TouchableOpacity>

        {/* Profile */}
        <TouchableOpacity onPress={() => router.push("../Screens/Profile")}>
          <Image
            source={
              pathname === "/Screens/Profile"
                ? require("../../assets/images/profileColor.png")
                : require("../../assets/images/profileWhite.png")
            }
            style={{ width: 40, height: 40, marginBottom: '60%' }}
          />
        </TouchableOpacity>
      </View>
    </>
  );
}

import { router } from "expo-router";
import React from "react";
import { Modal, View, Text, TouchableOpacity, Image } from "react-native";

type LoginSuccessProps = {
  visible: boolean;
  onClose: () => void;
};

export default function LoginSuccess({ visible, onClose }: LoginSuccessProps) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.5)",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View
          style={{
            backgroundColor: "white",
            padding: 20,
            borderRadius: 10,
            width: "80%",
            alignItems: "center",
            elevation: 10,
            shadowColor: "#000",
            shadowOpacity: 0.25,
            shadowRadius: 4,
          }}
        >
          <Image style={{ width: 100, height: 100 }} source={require("../../assets/images/confetti.png")}></Image>
          <Text style={{ fontSize: 20 }}>Bem vindo!</Text>
          <TouchableOpacity
            onPress={() => {
              onClose();
              router.push("../Screens/Home");
            }}
            style={{
              backgroundColor: "#8D3E3E",
              padding: 10,
              borderRadius: 8,
              width: "20%",
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <Text style={{ color: "white" }}>Ok</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

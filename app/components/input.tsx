import React from "react";
import { View, TextInput, Image, StyleSheet } from "react-native";

type CustomInputProps = {
    placeholder: string;
    icon: any;
};

export default function CustomInput({ placeholder, icon }: CustomInputProps) {
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor="#000000ff"
            />
            <Image source={icon} style={styles.icon} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#EAEAEA",
        borderRadius: 10,
        padding: 5,
        marginVertical: 5,
    },
    icon: {
        width: 24,
        height: 24,
        alignSelf: 'center',
        color: 'black'
    },
    input: {
        flex: 1,
        textAlign: 'left',
        fontSize: 16,
        color: "#000",
    },
});

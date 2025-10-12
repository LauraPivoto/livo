import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { useState } from "react";

export default function WriteNewPost() {
    const [text, setText] = useState("");

    return (
        <View
            style={{
                width: '90%',
                height: 48,
                backgroundColor: 'white',
                marginTop: '5%',
                borderColor: '#bbb',
                borderWidth: 1,
                borderRadius: 8,
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 12,
                justifyContent: 'space-between'
            }}
        >
            <TextInput
                style={{
                    flex: 1,
                    fontSize: 16,
                    color: '#333',
                }}
                placeholder="Escreva um post sobre..."
                placeholderTextColor="#888"
                value={text}
                onChangeText={setText}
            />
            <TouchableOpacity
                style={{
                    backgroundColor: '#8D3E3E',
                    paddingHorizontal: 16,
                    paddingVertical: 6,
                    borderRadius: 12,
                    marginLeft: 8,
                }}
                onPress={() => {/* ação do post */ }}
            >
                <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 15 }}>Post</Text>
            </TouchableOpacity>
        </View>
    );
}
import { router } from "expo-router";
import React from "react";
import { Text, Image, View, ScrollView, TouchableOpacity } from "react-native";

const sections = [
    {
        title: "Lendo atualmente",
        books: [
            {
                id: 1,
                title: "Chovendo Estrelas",
                image: require("../../assets/images/chovendo-estrelas.png"),
                pdfUrl: "../../assets/pdf/odesigndodiaadia.pdf",
                progress: 30,
            },
            {
                id: 2,
                title: "Segredo nas Sombras",
                image: require("../../assets/images/segredo-nas-sombras.png"),
                pdfUrl: "../../assets/pdf/odesigndodiaadia.pdf",
                progress: 90,
            },
            {
                id: 3,
                title: "The Revels",
                image: require("../../assets/images/the-revels.png"),
                pdfUrl: "../../assets/pdf/odesigndodiaadia.pdf",
                progress: 90,
            },
            {
                id: 4,
                title: "Vergonha",
                image: require("../../assets/images/vergonha.png"),
                pdfUrl: "../../assets/pdf/odesigndodiaadia.pdf",
                progress: 90,
            },
        ],
    },
    {
        title: "Baixados",
        books: [
            {
                id: 5,
                title: "Cinco Reinos",
                image: require("../../assets/images/cinco-reinos.png"),
                pdfUrl: "../../assets/pdf/odesigndodiaadia.pdf",
                progress: 5,
            },
            {
                id: 6,
                title: "Harry Potter e as Relíquias da Morte",
                image: require("../../assets/images/hp.png"),
                pdfUrl: "../../assets/pdf/odesigndodiaadia.pdf",
                progress: 10,
            },
        ],
    },
    {
        title: "Talvez você goste",
        books: [
            {
                id: 7,
                title: "Uma história de vida",
                image: require("../../assets/images/paulo-freire.png"),
                pdfUrl: "../../assets/pdf/odesigndodiaadia.pdf",
                progress: 0,
            },
        ],
    },
    {
        title: "Pesquisados",
        books: [
            {
                id: 8,
                title: "Tom vermelho do verde",
                image: require("../../assets/images/image.png"),
                pdfUrl: "../../assets/pdf/odesigndodiaadia.pdf",
                progress: 0,
            },
        ],
    },
];

const LivroList = () => {
    return (
        <ScrollView style={{ padding: 16 }} contentContainerStyle={{ paddingBottom: 200 }}>
            {sections.map((section, idx) => (
                <View key={section.title}>
                    <Text style={{ fontSize: 18, marginBottom: 10 }}>{section.title}:</Text>
                    <ScrollView
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ gap: 16 }}
                    >
                        {section.books.map((book) => (
                            <View
                                key={book.id}
                                style={{
                                    alignItems: "center",
                                    width: 100,
                                }}
                            >
                                <TouchableOpacity
                                    onPress={() => router.push("../Screens/ReadBook")}
                                >
                                    <Image
                                        source={book.image}
                                        style={{ width: 90, height: 140, borderRadius: 4 }}
                                    />
                                </TouchableOpacity>
                                <Text style={{ marginTop: 6, fontWeight: "600", textAlign: 'center' }}>{book.title}</Text>
                                {book.progress !== null && (
                                    <Text style={{ color: "#555" }}>{book.progress}%</Text>
                                )}
                            </View>
                        ))}
                    </ScrollView>
                    {idx < sections.length - 1 && (
                        <View style={{ height: 1, backgroundColor: "#ddd", marginVertical: 18, width: "100%" }} />
                    )}
                </View>
            ))}
        </ScrollView>
    );
};

export default LivroList;
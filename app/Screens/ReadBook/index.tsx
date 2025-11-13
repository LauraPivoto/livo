import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function ReadBook() {
    const [fontSize, setFontSize] = useState(100); // % do zoom
    const [isLandscape, setIsLandscape] = useState(false);
    const [isDarkTheme, setIsDarkTheme] = useState(false);

    const aumentarFonte = () => {
        if (fontSize < 150) {
            setFontSize(fontSize + 10);
        }
    };

    const diminuirFonte = () => {
        if (fontSize > 50) {
            setFontSize(fontSize - 10);
        }
    };

    const girarTela = () => {
        setIsLandscape(!isLandscape);
    };

    const trocarTema = () => {
        setIsDarkTheme(!isDarkTheme);
    };

    return (
        <View style={[
            styles.container,
            isDarkTheme && styles.darkTheme,
            isLandscape && styles.landscapeMode
        ]}>
            <StatusBar backgroundColor={isDarkTheme ? '#1a1a1a' : '#007AFF'} />

            {/* HEADER COM BOTÕES NO CENTRO */}
            <View style={[
                styles.header,
                isDarkTheme && styles.darkHeader
            ]}>

                {/* BOTÕES NO CENTRO */}
                <View style={styles.centerButtons}>
                    {/* BOTÃO TAMANHO DA FONTE */}
                    <View style={styles.buttonGroup}>
                        <TouchableOpacity
                            style={[
                                styles.iconButton,
                                isDarkTheme && styles.darkButton
                            ]}
                            onPress={diminuirFonte}
                        >
                            <Text style={styles.iconText}>A⁻</Text>
                        </TouchableOpacity>

                        <Text style={[
                            styles.fontSizeText,
                            isDarkTheme && styles.darkText
                        ]}>
                            {fontSize}%
                        </Text>

                        <TouchableOpacity
                            style={[
                                styles.iconButton,
                                isDarkTheme && styles.darkButton
                            ]}
                            onPress={aumentarFonte}
                        >
                            <Text style={styles.iconText}>A⁺</Text>
                        </TouchableOpacity>
                    </View>

                    {/* BOTÃO GIRAR TELA */}
                    <TouchableOpacity
                        style={[
                            styles.iconButton,
                            isDarkTheme && styles.darkButton
                        ]}
                        onPress={girarTela}
                    >
                        <Text style={styles.iconText}>
                            {isLandscape ? '📱' : '🔄'}
                        </Text>
                    </TouchableOpacity>

                    {/* BOTÃO TROCAR TEMA */}
                    <TouchableOpacity
                        style={[
                            styles.iconButton,
                            isDarkTheme && styles.darkButton
                        ]}
                        onPress={trocarTema}
                    >
                        <Text style={styles.iconText}>
                            {isDarkTheme ? '☀️' : '🌙'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* PDF */}
            <WebView testID="webview-book"
                source={{
                    uri: 'https://drive.google.com/file/d/1kklTm_F9xr9kLz9Ms9xjm07QEHf42M8u/view?usp=sharing'
                }}
                style={[
                    styles.pdf,
                    isDarkTheme && styles.darkPdf
                ]}
                injectedJavaScript={`
                    // Aplica zoom baseado no fontSize
                    document.body.style.zoom = '${fontSize}%';
                    // Aplica tema escuro se necessário
                    document.body.style.filter = '${isDarkTheme ? 'invert(1) hue-rotate(180deg)' : 'none'}';
                    true;
                `}
                javaScriptEnabled={true}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    darkTheme: {
        backgroundColor: '#1a1a1a',
    },
    landscapeMode: {
        // Você pode adicionar estilos específicos para landscape aqui
    },
    header: {
        marginTop: '10%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        paddingVertical: 12,
        backgroundColor: '#b4b4b4ff',
    },
    darkHeader: {
        backgroundColor: '#2d2d2d',
    },
    backButton: {
        padding: 8,
        minWidth: 40,
    },
    backButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    menuButton: {
        padding: 8,
        minWidth: 40,
        alignItems: 'flex-end',
    },
    menuButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    centerButtons: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 15,
        marginHorizontal: 10,
    },
    buttonGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    iconButton: {
        padding: 10,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
        minWidth: 40,
        alignItems: 'center',
    },
    darkButton: {
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    iconText: {
        fontSize: 16,
        color: 'white',
    },
    fontSizeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
        minWidth: 40,
        textAlign: 'center',
    },
    darkText: {
        color: '#e0e0e0',
    },
    pdf: {
        flex: 1,
    },
    darkPdf: {
        backgroundColor: '#1a1a1a',
    },
});
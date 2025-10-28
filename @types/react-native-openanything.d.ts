declare module 'react-native-openanything' {
    const OpenAnything: {
        Pdf: (url: string) => void;
        // você pode adicionar outros métodos se precisar, por exemplo:
        // Text: (text: string) => void;
        // Image: (url: string) => void;
    };
    export default OpenAnything;
}
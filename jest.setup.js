import 'react-native-gesture-handler/jestSetup';

jest.mock('expo-router', () => ({
    useRouter: () => ({ push: jest.fn(), back: jest.fn() }),
}));

jest.mock('expo-asset', () => ({
    Asset: { loadAsync: jest.fn() },
}));

jest.mock('expo-file-system', () => ({
    documentDirectory: '/tmp/',
}));

jest.mock('./app/components/input', () => {
    const { TextInput } = require('react-native');
    return ({ placeholder }) => <TextInput placeholder={placeholder} testID={`input-${placeholder}`} />;
});

jest.mock('./app/components/login-sucess-modal', () => {
    const { View, Text } = require('react-native');
    return ({ visible }) =>
        visible ? (
            <View testID="success-modal">
                <Text>Login Success Modal</Text>
            </View>
        ) : null;
});

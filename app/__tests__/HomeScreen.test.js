import { render } from '@testing-library/react-native';
import HomeScreen from '../Screens/Home';

// Mocks
jest.mock('expo-router', () => ({
    useRouter: jest.fn(),
}));

jest.mock('../components/input', () => 'CustomInput');
jest.mock('../components/login-sucess-modal', () => 'LoginSuccess');
jest.mock('../components/newPost', () => 'WriteNewPost');
jest.mock('../components/postItem', () => 'PostList');

describe('HomeScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('deve renderizar corretamente os textos principais', () => {
        const { getByText } = render(<HomeScreen />);

        expect(getByText('Sua ofensiva essa semana:')).toBeTruthy();
        expect(getByText('Muito bom!')).toBeTruthy();
    });

    it('deve renderizar todos os dias da semana', () => {
        const { getByText } = render(<HomeScreen />);

        const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
        dias.forEach((dia) => {
            expect(getByText(dia)).toBeTruthy();
        });
    });

    it('deve conter os componentes filhos principais', () => {
        const { UNSAFE_queryAllByType } = render(<HomeScreen />);
        // Checa se WriteNewPost e PostList renderizam
        expect(UNSAFE_queryAllByType('WriteNewPost').length).toBeGreaterThan(0);
        expect(UNSAFE_queryAllByType('PostList').length).toBeGreaterThan(0);
    });
});

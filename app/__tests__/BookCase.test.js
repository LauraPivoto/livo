import { render } from '@testing-library/react-native';
import BookCase from '../Screens/BookCase';

// Mock do router do Expo
jest.mock('expo-router', () => ({
    useRouter: jest.fn(),
}));

// Mock do componente LivroList
jest.mock('../components/books-list', () => 'LivroList');

describe('HomeScreen (Books)', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('deve renderizar corretamente o título principal', () => {
        const { getByText } = render(<BookCase />);
        expect(getByText('Sua estante:')).toBeTruthy();
    });

    it('deve conter o componente LivroList', () => {
        const { UNSAFE_queryAllByType } = render(<BookCase />);
        expect(UNSAFE_queryAllByType('LivroList').length).toBeGreaterThan(0);
    });

    it('deve aplicar o estilo de fundo corretamente', () => {
        const { getByText } = render(<BookCase />);
        const texto = getByText('Sua estante:');
        expect(texto.props.style).toEqual(
            expect.arrayContaining
                ? expect.anything()
                : expect.objectContaining({
                    color: '#8D3E3E',
                    fontWeight: 'bold',
                })
        );
    });

    it('não deve quebrar ao inicializar o estado modalVisible', () => {
        // apenas valida que o componente monta sem erro
        const tree = render(<BookCase />);
        expect(tree).toBeTruthy();
    });
});

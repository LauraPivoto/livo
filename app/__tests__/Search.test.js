
import { render, screen } from '@testing-library/react-native';
import Search from '@/app/components/search';
import SearchView from '@/app/Screens/Search';

// Mock do componente Search para simplificar o teste
jest.mock('@/app/components/search', () => {
    return () => {
        return null;
    };
});

// Mock do useRouter do expo-router
jest.mock('expo-router', () => ({
    useRouter: jest.fn(() => ({
        push: jest.fn(),
    })),
}));

describe('HomeScreen', () => {
    it('deve renderizar a tela sem erros', () => {
        const { toJSON } = render(<SearchView />);
        expect(toJSON()).toBeTruthy();
    });

    it('deve mostrar o texto "Sua ofensiva essa semana:"', () => {
        render(<SearchView />);
        expect(screen.getByText('Sua ofensiva essa semana:')).toBeTruthy();
    });

    it('deve renderizar o componente Search', () => {
        render(<SearchView />);
        expect(screen.getByTestId('search-component')).toBeTruthy();
    });
});

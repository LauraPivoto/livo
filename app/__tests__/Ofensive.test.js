import React from 'react';
import { render, screen } from '@testing-library/react-native';
import Offensive from '@/app/Screens/Ofensive';

// Mock do useRouter do expo-router
jest.mock('expo-router', () => ({
    useRouter: jest.fn(() => ({
        push: jest.fn(),
    })),
}));

// Mock das imagens para não dar erro no Jest
jest.mock('../../assets/images/clock.png', () => 1);
jest.mock('../../assets/images/checked.png', () => 1);
jest.mock('../../assets/images/thumbs-up.png', () => 1);
jest.mock('../../assets/images/night.png', () => 1);
jest.mock('../../assets/images/icons8-horror-94.png', () => 1);
jest.mock('../../assets/images/bookcaseColor.png', () => 1);

describe('Offensive Screen', () => {
    it('deve renderizar a tela sem erros', () => {
        const { toJSON } = render(<Offensive />);
        expect(toJSON()).toBeTruthy();
    });

    it('deve mostrar o texto "Melhore seu hábito de leitura:"', () => {
        render(<Offensive />);
        expect(screen.getByText('Melhore seu hábito de leitura:')).toBeTruthy();
    });

    it('deve mostrar o texto "De acordo com os seus hábitos:"', () => {
        render(<Offensive />);
        expect(screen.getByText('De acordo com os seus hábitos:')).toBeTruthy();
    });

    it('deve renderizar os botões "Definir meta diária" e "Escolher horário para ler"', () => {
        render(<Offensive />);
        expect(screen.getByText('Definir meta diária')).toBeTruthy();
        expect(screen.getByText('Escolher horário para ler')).toBeTruthy();
    });

    it('deve renderizar os cards com hábitos', () => {
        render(<Offensive />);
        expect(screen.getByText('Você gosta de ler a noite')).toBeTruthy();
        expect(screen.getByText('Você lê 40 minutos por dia')).toBeTruthy();
        expect(screen.getByText('Você gosta de livros de terror')).toBeTruthy();
        expect(screen.getByText('Você lê 1 livro por semana')).toBeTruthy();
    });
});

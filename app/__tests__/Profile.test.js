import React from 'react';
import { render, screen } from '@testing-library/react-native';
import HomeScreen from '../Screens/Home'; // ajuste o caminho conforme seu projeto
import Profile from '@/app/Screens/Profile';
import { Image } from 'react-native';

// Mock do useRouter do expo-router
jest.mock('expo-router', () => ({
    useRouter: jest.fn(() => ({
        push: jest.fn(),
    })),
}));

// Mock das imagens para não quebrar o Jest
jest.mock('../../assets/images/user.png', () => 1);
jest.mock('../../assets/images/the-revels.png', () => 1);
jest.mock('../../assets/images/paulo-freire.png', () => 1);
jest.mock('../../assets/images/vergonha.png', () => 1);

describe('Profile HomeScreen', () => {
    it('deve renderizar a tela sem erros', () => {
        const { toJSON } = render(<Profile />);
        expect(toJSON()).toBeTruthy();
    });

    it('deve mostrar o texto "Seu perfil:"', () => {
        render(<Profile />);
        expect(screen.getByText('Seu perfil:')).toBeTruthy();
    });

    it('deve mostrar o texto de saudação "Olá eu sou a Laura!"', () => {
        render(<Profile />);
        expect(screen.getByText('Olá eu sou a Laura!')).toBeTruthy();
    });

    it('deve mostrar o texto "Leu recentemente:"', () => {
        render(<Profile />);
        expect(screen.getByText('Leu recentemente:')).toBeTruthy();
    });

    it('deve renderizar os cards de estatísticas', () => {
        render(<Profile />);
        expect(screen.getByText('Amigos')).toBeTruthy();
        expect(screen.getByText('Opiniões')).toBeTruthy();
        expect(screen.getByText('Livros lidos')).toBeTruthy();
        const tens = screen.getAllByText('10');
        expect(tens.length).toBe(2); // confirma que existem dois elementos com "10"
        expect(screen.getByText('100')).toBeTruthy(); // Livros lidos
    });

    // it('deve renderizar todas as imagens de livros', () => {
    //     render(<Profile />);
    //     const bookImages = screen.getAllByTestId('book-image');
    //     expect(bookImages.length).toBe(3);
    // });
});

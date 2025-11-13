import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Register from '../Register';
import { useRouter } from 'expo-router';

// 🔹 Mock do router do Expo
jest.mock('expo-router', () => ({
    useRouter: jest.fn(),
}));

describe('Register screen', () => {
    const mockPush = jest.fn();

    beforeEach(() => {
        useRouter.mockReturnValue({ push: mockPush });
    });

    it('renderiza corretamente os principais textos', () => {
        const { getByText } = render(<Register />);
        expect(getByText('Livo')).toBeTruthy();
        expect(getByText('Crie sua conta')).toBeTruthy();
        expect(getByText('Criar conta')).toBeTruthy();
    });

    it('chama router.push ao clicar em "Entrar"', () => {
        const { getByText } = render(<Register />);
        const entrarButton = getByText('Entrar');
        fireEvent.press(entrarButton);
        expect(mockPush).toHaveBeenCalledWith('../');
    });
});

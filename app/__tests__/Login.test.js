import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Login from '../index';

describe('Login screen', () => {
    it('renders main texts', () => {
        const { getByText } = render(<Login />);

        expect(getByText('Livo')).toBeTruthy();
        expect(getByText('Olá')).toBeTruthy();
        expect(getByText('Entre com sua conta')).toBeTruthy();
        expect(getByText('Entrar')).toBeTruthy();
    });

    it('shows success modal when "Entrar" is pressed', () => {
        const { getByText, queryByTestId } = render(<Login />);
        expect(queryByTestId('success-modal')).toBeNull();

        fireEvent.press(getByText('Entrar'));
        expect(queryByTestId('success-modal')).toBeTruthy();
    });

    it('navigates when "Crie uma" is pressed', () => {
        const mockPush = jest.fn();
        jest.spyOn(require('expo-router'), 'useRouter').mockReturnValue({ push: mockPush });

        const { getByText } = render(<Login />);
        fireEvent.press(getByText('Crie uma'));
        expect(mockPush).toHaveBeenCalledWith('../Register');
    });
});

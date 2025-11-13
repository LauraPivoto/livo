import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import ReadBook from '../Screens/ReadBook'; // ajuste o caminho
import { WebView } from 'react-native-webview';

// Mock do WebView
jest.mock('react-native-webview', () => {
    return {
        WebView: (props) => <mock-webview {...props} />,
    };
});

describe('ReadBook Screen', () => {
    beforeEach(() => {
        render(<ReadBook />);
    });

    it('deve renderizar os botões de aumentar e diminuir fonte', () => {
        expect(screen.getByText('A⁻')).toBeTruthy();
        expect(screen.getByText('A⁺')).toBeTruthy();
    });

    it('deve renderizar botão de girar tela e trocar tema', () => {
        expect(screen.getByText('🔄')).toBeTruthy();
        expect(screen.getByText('🌙')).toBeTruthy();
    });

    it('deve mostrar o valor inicial da fonte', () => {
        expect(screen.getByText('100%')).toBeTruthy();
    });

    it('deve aumentar e diminuir o tamanho da fonte', () => {
        const aumentarBtn = screen.getByText('A⁺');
        const diminuirBtn = screen.getByText('A⁻');

        fireEvent.press(aumentarBtn);
        expect(screen.getByText('110%')).toBeTruthy();

        fireEvent.press(diminuirBtn);
        fireEvent.press(diminuirBtn);
        expect(screen.getByText('90%')).toBeTruthy();


    });

    it('deve alternar tema escuro e claro', () => {
        const temaBtn = screen.getByText('🌙');
        fireEvent.press(temaBtn);
        expect(screen.getByText('☀️')).toBeTruthy();
        fireEvent.press(screen.getByText('☀️'));
        expect(screen.getByText('🌙')).toBeTruthy();
    });

    it('deve alternar o modo landscape e atualizar ícone', () => {
        const girarBtn = screen.getByText('🔄');
        fireEvent.press(girarBtn);
        expect(screen.getByText('📱')).toBeTruthy();
        fireEvent.press(screen.getByText('📱'));
        expect(screen.getByText('🔄')).toBeTruthy();
    });

    it('deve renderizar o WebView', () => {
        const webview = screen.getByTestId('webview-book');
        expect(webview.props.source.uri).toBe(
            'https://drive.google.com/file/d/1kklTm_F9xr9kLz9Ms9xjm07QEHf42M8u/view?usp=sharing'
        );
    });

});

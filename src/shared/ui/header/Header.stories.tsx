import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Header } from './Header';

const meta = {
    title: 'Components/Header',
    component: Header,
    args: {
        isAuthenticated: false,
        language: 'English',
    },
    argTypes: {
        isAuthenticated: {
            control: 'boolean',
            description: 'Shows the authenticated or unauthenticated header state.',
        },
        language: {
            control: 'select',
            options: ['English', 'Русский'],
        },
        onSignUp: { action: 'sign up', table: { disable: true } },
        onLogIn: { action: 'log in', table: { disable: true } },
        onNotificationsClick: { action: 'notifications', table: { disable: true } },
        onLanguageChange: { action: 'language changed', table: { disable: true } },
        className: { table: { disable: true } },
    },
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NotAuthenticated: Story = {
    args: {
        isAuthenticated: false,
    },
};

export const Authenticated: Story = {
    args: {
        isAuthenticated: true,
    },
};

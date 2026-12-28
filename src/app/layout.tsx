import type { Metadata } from 'next';
import { inter } from '@/shared/styles/font';
import { Providers } from './providers';
import './global.css';
import {Header} from "@/shared/ui/header";

export const metadata: Metadata = {
    title: 'Frontend project',
    description: 'Frontend application',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="ru" className={inter.className}>
            <body>
                <Header/>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}

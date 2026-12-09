import type { Metadata } from 'next';
import Header from '@/components/partials/header';
import Footer from '@/components/partials/footer';
import '@/styles/app.scss';

export const metadata: Metadata = {
    title: 'Budget',
    description: 'A personal financial plan.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body>
                <div className="container">
                    <Header />
                    <main>{children}</main>
                    <Footer />
                </div>
            </body>
        </html>
    );
}

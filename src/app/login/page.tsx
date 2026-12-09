import type { Metadata } from 'next';
import LoginForm from '@/components/login/login.form';
import '@/styles/login.scss';

export const metadata: Metadata = {
    title: 'Login | Budget',
};

export default function LoginPage() {
    return <LoginForm />;
}

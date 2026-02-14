// app/ClientProviders.tsx
'use client';

import { SessionProvider } from 'next-auth/react';
import { SessionValidator } from '@/components/SessionValidator';
import { PrivatePageValidator } from '@/components/PrivatePageValidator';
import Providers from "../../providers"; // Ваши остальные провайдеры (PrimeReact и т.д.)

export default function ClientProviders({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider
            refetchInterval={30}
            refetchOnWindowFocus={true}
        >
            <SessionValidator />
            <PrivatePageValidator />
            <Providers>
                {children}
            </Providers>
        </SessionProvider>
    );
}
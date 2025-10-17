'use client';

import {SessionProvider} from 'next-auth/react';
import { SessionValidator } from '@/components/SessionValidator';
import { PrivatePageValidator } from '@/components/PrivatePageValidator';

export default function Providers({
                                      children,
                                  }: {
    children: React.ReactNode;
}) {
    return (
        <SessionProvider
            refetchInterval={30} // Проверяем сессию каждые 30 секунд (уменьшено с 60)
            refetchOnWindowFocus={true} // Проверяем при фокусе окна
        >
            <SessionValidator />
            <PrivatePageValidator />
            {children}
        </SessionProvider>
    );
}

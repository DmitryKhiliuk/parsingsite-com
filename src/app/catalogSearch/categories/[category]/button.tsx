'use client'
import React from 'react';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';

export const Button = () => {

    const searchParams = useSearchParams();
    const pathname = usePathname()
    const { replace } = useRouter()
    const params = new URLSearchParams(searchParams)

    const handleChange = () => {
        const params = new URLSearchParams()
        params.set('per_page', '18')
        replace(`${pathname}?${params.toString()}`)
    }

    return (
        <div>
            <button onClick={handleChange}>MORE</button>
        </div>
    );
};


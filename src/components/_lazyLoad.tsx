'use client'

import {useEffect, useRef, useState} from 'react';

interface LazyLoadProps {
    children: React.ReactNode;
    placeholder?: React.ReactNode;
    rootMargin?: string;
}

export const LazyLoad = ({children, placeholder = <div>Загрузка...</div>, rootMargin = '100px'}: LazyLoadProps) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {rootMargin}
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [rootMargin]);

    return <div ref={ref}>{isVisible ? children : placeholder}</div>;
};
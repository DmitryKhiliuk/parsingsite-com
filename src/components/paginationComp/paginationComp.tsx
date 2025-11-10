'use client'
import React, {useEffect, useState} from 'react';
import {usePathname} from "next/navigation";
import { useRouter } from 'nextjs-toploader/app';
import {PAGE_SIZE} from "@/const/other";

type PaginationCompPropsType = {
    totalPages: string
}

export const PaginationComp = ({totalPages}: PaginationCompPropsType) => {
    const router = useRouter();
    const pathname = usePathname();

    const [rows] = useState(9);
    const total = totalPages ? Math.ceil(+totalPages / PAGE_SIZE) : 0;

    const getPageFromQuery = (): number => {
        if (typeof window === 'undefined') return 1;
        const params = new URLSearchParams(window.location.search);
        const page = Number(params.get('page'));
        return page && page > 0 ? page : 1;
    };

    const [first, setFirst] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        const page = getPageFromQuery();
        setFirst((page - 1) * rows);
        setCurrentPage(page);
    }, [pathname]);

    type PageType = number | string;

    const getPages = (): PageType[] => {
        const pages: PageType[] = [];

        if (total <= 7) {
            return Array.from({ length: total }, (_, i) => i + 1);
        }

        pages.push(1);

        if (currentPage > 4) {
            pages.push('...');
        }

        const startPage = Math.max(2, currentPage - 1);
        const endPage = Math.min(total - 1, currentPage + 1);

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        if (endPage < total - 1) {
            pages.push('...');
        }

        pages.push(total);

        return pages;
    };

    const handlePageClick = (page: PageType) => {
        if (page === '...') return;
        setFirst((Number(page) - 1) * rows);
        setCurrentPage(Number(page));
        router.push(`${pathname}?page=${page}`);
    };

    return (
        <div className="custom-pagination" style={{display: 'flex', alignItems: 'center', gap: 4, margin: '24px 0', justifyContent: 'center'}}>
            <button
                onClick={() => handlePageClick(currentPage - 1)}
                disabled={currentPage === 1}
                style={{padding: '6px 12px', borderRadius: 4, border: '1px solid #ccc', background: currentPage === 1 ? '#f5f5f5' : '#fff', cursor: currentPage === 1 ? 'not-allowed' : 'pointer'}}
            >&lt;</button>
            {getPages().map((page, idx) =>
                page === '...'
                    ? <span key={`ellipsis-${idx}`} style={{margin: '0 6px', color: '#888'}}>...</span>
                    : <button
                        key={`page-${page}`}
                        onClick={() => handlePageClick(page)}
                        style={{
                            fontWeight: Number(page) === currentPage ? 'bold' : 'normal',
                            margin: '0 2px',
                            padding: '6px 12px',
                            borderRadius: 4,
                            border: '1px solid #ccc',
                            background: Number(page) === currentPage ? '#60DC00' : '#fff',
                            color: '#222',
                            cursor: Number(page) === currentPage ? 'default' : 'pointer',
                            transition: 'background 0.2s',
                        }}
                        disabled={Number(page) === currentPage}
                    >{page}</button>
            )}
            <button
                onClick={() => handlePageClick(currentPage + 1)}
                disabled={currentPage === total}
                style={{padding: '6px 12px', borderRadius: 4, border: '1px solid #ccc', background: currentPage === total ? '#f5f5f5' : '#fff', cursor: currentPage === total ? 'not-allowed' : 'pointer'}}
            >&gt;</button>
        </div>
    );
};

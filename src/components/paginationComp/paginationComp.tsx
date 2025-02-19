'use client'
import React, {useState} from 'react';
import {Paginator} from "primereact/paginator";
import {usePathname} from "next/navigation";
import { useRouter } from 'nextjs-toploader/app';

type PaginationCompPropsType = {
    totalPages: string | null
}

export const PaginationComp = ({totalPages}: PaginationCompPropsType) => {

    const router = useRouter()
    const pathname = usePathname()

    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(9);
    const [page, setPage] = useState(0);
    console.log(totalPages)
    const onPageChange = (event) => {
        setFirst(event.first);
        setPage(event.page)
        router.push(`${pathname}?page=${event.page + 1}`)
    };

    return (
        <div>
            <Paginator first={first} rows={rows} totalRecords={+totalPages!} onPageChange={onPageChange} />
        </div>
    );
};


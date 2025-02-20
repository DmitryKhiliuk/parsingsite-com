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
    const [page, setPage] = useState(0);
    console.log(first)
    const onPageChange = (event) => {
        setFirst(event.first);

        router.push(`${pathname}?page=${event.page + 1}`)
    };

    return (
        <div>
            <Paginator first={first} rows={9} totalRecords={+totalPages!} onPageChange={onPageChange} pageLinkSize={15}/>
        </div>
    );
};


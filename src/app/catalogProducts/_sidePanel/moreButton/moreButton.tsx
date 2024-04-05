'use client'
import React, {useState} from 'react';
import {Button} from "primereact/button";
import {usePathname, useRouter, useSearchParams} from "next/navigation";
import Link from "next/link";

interface MoreButtonPropsType {
    type: string
}

export const MoreButton = ({type}:MoreButtonPropsType) => {

    const [visibleCat, setVisibleCat] = useState(true)
    const [visibleTag, setVisibleTag] = useState(true)


    const searchParams = useSearchParams()
    const pathname = usePathname()
    const { replace } = useRouter()
    const onClickHandler = () => {
       /* if (type === 'tags') {
            setVisibleTag(false)
        }
        if (type === 'categories') setVisibleCat(false)
        const params = new URLSearchParams(searchParams)
        type === 'tags' ?
        params.set('sideTags', 'per_page=100') :
        params.set('sideCategories', 'per_page=100')
        type === 'tags' ?
        replace(`${pathname}?${params.toString()}#tags`) :
        replace(`${pathname}?${params.toString()}`)*/
    }
    
    return (
        <div>
            {type === 'categories' && visibleCat && <Button onClick={onClickHandler}>Показать больше</Button>}
            {type === 'tags' && visibleTag && <Button onClick={onClickHandler}>Показать больше</Button>}

        </div>
    );
};


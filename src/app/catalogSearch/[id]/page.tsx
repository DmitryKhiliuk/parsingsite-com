import React from 'react';
import {ProductPage} from "@/app/catalogSearch/_productPage";

const Page = ({params, searchParams}:{params: {id: string}, searchParams: {type:string, category: string, categoryId: string}}) => {

    console.log(searchParams)

    return (
        <div>
            <ProductPage id={params.id} type={searchParams.type} category={searchParams.category} categoryId={searchParams.categoryId}/>
        </div>
    );
};

export default Page;
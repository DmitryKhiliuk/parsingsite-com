import React from 'react';
import {ProductPage} from "@/app/catalogSearch/_productPage";
import {ArticlePage} from "@/app/blog/_articlePage";

const Page = ({params, searchParams}:{params: {id: string}, searchParams: {type:string, category: string, categoryId: string}}) => {

    console.log(searchParams)

    return (
        <div>
            <ArticlePage id={params.id} type={searchParams.type} category={searchParams.category} categoryId={searchParams.categoryId}/>
        </div>
    );
};

export default Page;
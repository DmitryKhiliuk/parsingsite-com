import React from 'react';
import {ProductPage} from "@/app/catalogSearch/_productPage";

const Page = ({params}:{params: {id: string}}) => {
    return (
        <div>
            <ProductPage id={params.id}/>
        </div>
    );
};

export default Page;
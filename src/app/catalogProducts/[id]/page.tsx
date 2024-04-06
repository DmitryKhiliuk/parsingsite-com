import React from 'react';
import {permanentRedirect} from "next/navigation";

interface ProductPropsType {
    params: {
        id: string
    }

}

const Product = ({params: {id}}:ProductPropsType) => {

    permanentRedirect(`${id}/desc`)

    return (
        <div>
        </div>
    );
};

export default Product;
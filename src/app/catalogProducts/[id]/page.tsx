import React from 'react';

interface ProductPropsType {
    params: {
        id: string
    }

}

const Product = ({params: {id}}:ProductPropsType) => {
    return (
        <div>
            {id}
        </div>
    );
};

export default Product;
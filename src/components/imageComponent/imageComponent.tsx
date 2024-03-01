import * as React from 'react';
import Image from 'next/image'

interface ImageComponentPropsType {
    src: string
    width: number
    height: number
    alt: string
}

export const ImageComponent = ({src, width, height, alt}: ImageComponentPropsType) => {
    return (
        <>
            <Image
                src={src}
                width={width}
                height={height}
                alt={alt}
            />
        </>
    );
};


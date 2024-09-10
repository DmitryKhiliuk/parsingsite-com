import React from 'react';
import './accordion.scss'
import Image from "next/image";


interface SectionInterBlocksType {
    data: any
}

export const SectionInterBlocks = ({data}: SectionInterBlocksType) => {

    const dataBlocks = Object.values(data.blocks)

    return (
        <div className={'main'}>
            <ul className="c-accordion">
                {dataBlocks.map((el: any) => {
                    return <li key={el.id} className="c-accordion__item">
                        <Image
                            src={el.img}
                            alt={'customer'}
                            style={{
                                objectFit: 'cover',
                            }}
                            fill
                        />
                        <a href={`#${el.id}`} className="c-accordion__action">
                            <div className="c-accordion__content">
                                <h2 className="c-accordion__title c-accordion__title--hero c-accordion__title--hover-show" >
                                    {el.title}
                                </h2>
                                <p className="c-accordion__description">
                                    {el.desc}
                                </p>
                            </div>
                            <div className="c-accordion__aside">
                                <h2 className="c-accordion__title c-accordion__title--hover-hide">
                                    {el.titleAside}
                                </h2>
                            </div>
                        </a>
                    </li>
                })}
            </ul>
        </div>

    );
};

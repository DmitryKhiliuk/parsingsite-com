import React from 'react';
import './accordion.scss'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {CarouselComponent} from "@/components/carouselComponent";


interface SectionInterBlocksType {
    data: any
}

export const SectionInterBlocks = ({data}: SectionInterBlocksType) => {

    const dataBlocks = Object.values(data.blocks)

    return (
        <div className={'main'}>
            <div className={'container'}>
                <div className={'text'}>
                    <div className={'title'}><Htag tag={'h2'}>{data.title}</Htag></div>
                    <div className={'description'}><Htag tag={'h7'}>{data.description}</Htag></div>
                </div>
                <ul className="c-accordion">
                    {dataBlocks.map((el: any) => {
                        return <li key={el.id} className="c-accordion__item">
                            <Image
                                src={el.url}
                                alt={'customer'}
                                style={{
                                    objectFit: 'cover',
                                    mixBlendMode: 'multiply'
                                }}
                                fill
                            />
                            <a href={`#${el.id}`} className="c-accordion__action">
                                <div className="c-accordion__content">
                                    <h2 className="c-accordion__title c-accordion__title--hero c-accordion__title--hover-show"
                                        style={{color: '#279400'}}>
                                        {el.title}
                                    </h2>
                                    <p className="c-accordion__description">
                                        {el.desc}
                                    </p>
                                </div>
                                <div className="c-accordion__aside">
                                    <h2 className="c-accordion__title c-accordion__title--hover-hide">
                                        {el.titleaside}
                                    </h2>
                                </div>
                            </a>
                        </li>
                    })}
                </ul>
            </div>
            <div className={'slider'}>
                <CarouselComponent data={dataBlocks} comp={'imageCard'}/>
            </div>
        </div>

    );
};

import React from 'react';
import './accordion.scss'
import {parserService} from "@/data/parserService";
import Image from "next/image";


const data = [
    {
        id: 'cf',
        img: "https://avtoit.com/upload/iblock/8be/8becbeda995c187ed90c13cfe2140e4b.jpg",
        title: 'CUSTOMER',
        titleAside: 'CUSTOMER FACING',
        desc:  'Click the appropriate job role below if ...'
    },
    {
        id: 'corp',
        img: "https://avtoit.com/upload/iblock/dd3/dd3c073ea0347427bfb6a720395fb518.jpg",
        title: 'CORPORATE',
        titleAside: 'CORPORATE',
        desc:  'Click the appropriate job role below if ...'
    },
    {
        id: 'lead',
        img: "https://avtoit.com/upload/iblock/d93/d9363bc80ec9309c1c99a331a4cff62a.jpg",
        title: 'LEADERSHIP',
        titleAside: 'LEADERSHIP',
        desc:  'Click the appropriate job role below if ...'
    },
    {
        id: 'warehouse',
        img: "https://avtoit.com/upload/iblock/d14/d14485fc8fea5443448b979ed38b2ea1.jpg",
        title: 'LEADERSHIP',
        titleAside: 'LEADERSHIP',
        desc:  'Click the appropriate job role below if ...'
    },
    {
        id: 'asd',
        img: "https://fusion-universal-assets-production.s3.amazonaws.com/file-host/5af42070-0533-49eb-9822-934eebf32cb7--1399798036194765884-/8/Customer-facing-1.png",
        title: 'CORPORATE',
        titleAside: 'CORPORATE',
        desc:  'Click the appropriate job role below if ... Click the appropriate job role below if ... Click the appropriate job role below if ... Click the appropriate job role below if ... Click the appropriate job role below if ... Click the appropriate job role below if ...'
    },
]

export const SectionInterBlocks = () => {
    return (
        <div className={'main'}>
            <ul className="c-accordion">
                {data.map((el) => {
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

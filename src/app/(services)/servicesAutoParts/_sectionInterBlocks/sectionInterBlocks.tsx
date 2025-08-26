import React from 'react';
import './accordion.scss'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {CarouselComponent} from "@/components/carouselComponent";


// Тип пропсов для компонента секции
interface SectionInterBlocksType {
    data: any
}

export const SectionInterBlocks = ({data}: SectionInterBlocksType) => {
    // Формируем массив блоков для отображения
    const dataBlocks = Object.values(data.blocks)

    return (
        // Основной контейнер секции
        <div className={'main'}>
            <div className={'container'}>
                <div className={'text'}>
                    {/* Заголовок секции */}
                    <div className={'title'}><Htag tag={'h2'}>{data.title}</Htag></div>
                    {/* Описание секции */}
                    <div className={'description'}><Htag tag={'h7'}>{data.description}</Htag></div>
                </div>
                {/* Аккордеон с блоками */}
                <ul className="c-accordion">
                    {dataBlocks.map((el: any) => {
                        return <li key={el.id} className="c-accordion__item">
                            {/* Картинка блока */}
                            <Image
                                src={el.url}
                                alt={'customer'}
                                style={{
                                    objectFit: 'cover',
                                    mixBlendMode: 'multiply'
                                }}
                                fill
                            />
                            {/* Ссылка-акция для раскрытия блока */}
                            <a href={`#${el.id}`} className="c-accordion__action">
                                <div className="c-accordion__content">
                                    {/* Заголовок блока */}
                                    <h2 className="c-accordion__title c-accordion__title--hero c-accordion__title--hover-show"
                                        style={{color: '#279400'}}>
                                        {el.title}
                                    </h2>
                                    {/* Описание блока */}
                                    <p className="c-accordion__description">
                                        {el.desc}
                                    </p>
                                </div>
                                <div className="c-accordion__aside">
                                    {/* Заголовок для скрытого состояния */}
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

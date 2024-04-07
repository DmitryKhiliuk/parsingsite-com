import React from 'react';
import {CATALOG, HOST, MAIN} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import styles from './headerProduct.module.sass'
import Image from "next/image";
import Link from "next/link";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {MenuItem} from "@/app/catalogProducts/[id]/headerProduct/menuItem";

interface HeaderProductPropsType {
    id: string
}

async function getProduct(id) {

    const url = `${HOST}/products/${id}`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })
    return response.json()
}


export const HeaderProduct = async ({id}: HeaderProductPropsType) => {

    const product = await getProduct(id)

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: CATALOG},
        {label: product.name, url: `${CATALOG}/${id}`},
    ]

    const htmlText = <div dangerouslySetInnerHTML={{ __html: product.short_description }}/>

    const categories: {name: string, id: string}[] = []
    product.categories.forEach((el) => categories.push({name: el.name, id: el.id}))

    const tags: {name: string, id: string}[] = []
    product.tags.forEach((el) => tags.push({name: el.name, id: el.id}))



    return (
        <div className={styles.main}>
            <div className={styles.bread}><BreadCrumbs data={crumbs}/></div>
            <div className={styles.mainSection}>
                <div className={styles.imageBox}>
                    <div className={styles.image}>
                        <Image
                            src={product.images[0]!.src}
                            fill={true}
                            sizes={''}
                            alt="img"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                </div>
                <div className={styles.content}>
                    <div className={styles.text}>
                        <div className={styles.title}><Htag tag={'h5'}>{product.name}</Htag></div>
                        <div className={styles.shortDesc}>{htmlText}</div>
                        <div className={styles.categories}>
                            <Htag tag={'breadcrumbs'}>Категории:</Htag>
                            {categories.map((el) => {
                                return <div key={el.id} className={styles.items}>
                                    <Link href={`/catalogProducts?sideCategories=category%3D${el.id}`}><Htag
                                        tag={'breadcrumbs'}>{el.name}</Htag></Link>
                                </div>
                            })}
                        </div>
                        <div className={styles.categories}>
                            <Htag tag={'breadcrumbs'}>Метки:</Htag>
                            <span style={{width: '15px'}}></span>
                            {tags.map((el) => {
                                return <div key={el.id} className={styles.items}>
                                    <Link href={`/catalogProducts?sideCategories=tag%3D${el.id}`}><Htag
                                        tag={'breadcrumbs'}>{el.name}</Htag></Link>
                                </div>
                            })}
                        </div>
                    </div>
                    <div className={styles.button}>
                        <ButtonComponent apperance={'primary'} type={'submit'} size={'large'}>
                            <Htag tag={'link'}>Скачать пример</Htag>
                        </ButtonComponent>
                    </div>
                </div>
            </div>
            <div className={styles.menu}>
                <MenuItem href={`/catalogProducts/${id}/desc`} name={'Описание'} page={'desc'}/>
                <MenuItem href={`/catalogProducts/${id}/reviews`} name={'Отзывы'} page={'reviews'}/>
            </div>
        </div>
    );
};


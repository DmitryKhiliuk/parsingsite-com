import React from 'react';
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from './reviews.module.sass'
import dayjs from "dayjs";
import 'dayjs/locale/ru'
import {Rating} from "primereact/rating";
import cn from "classnames";
import {FeedBackForm} from "@/app/catalogProducts/[id]/reviews/_feedBackForm";
import {Htag} from "@/components/Htag";

dayjs.locale('ru')
interface ReviewsPropsType {
    params: {
        id: string
    }
}

async function getReviews(id) {

    const url = `${HOST}/products/reviews?product=${id}`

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

const Reviews = async ({params: {id}}:ReviewsPropsType) => {

    const reviews = await getReviews(id)

    return (
        <div className={styles.main}>
            {
                reviews.length ?
                    <div className={styles.comments}>
                        {reviews.map((el) => {
                            return <div key={el.id} className={styles.item}>
                                <div className={styles.date}>{dayjs(el.date_created).format('DD MMMM YYYY')}</div>
                                <div className={styles.cont}>
                                    <div className={styles.name}><Htag tag={'h7'}>{el.reviewer ? el.reviewer : 'Аноним'}</Htag></div>
                                    <div className={styles.text} dangerouslySetInnerHTML={{__html: el.review}}/>
                                </div>
                                <div className={cn("card flex justify-content-center", styles.rate)}>
                                    <Rating value={el.rating} readOnly cancel={false}/>
                                </div>
                            </div>
                        })}
                    </div> :
                    <div className={styles.emptyText}>
                        На данный момент у нас нет отзывов, но вы можете поделиться своим мнением.<br/>
                        Ваш отзыв важен для нас. Пожалуйста, поделитесь своими впечатлениями, и оставьте отзыв, чтобы помочь нам стать лучше.
                    </div>
            }
            <FeedBackForm/>
        </div>
    );
};

export default Reviews;
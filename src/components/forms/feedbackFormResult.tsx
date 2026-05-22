'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {ButtonComponent} from '@/components/button'
import {Htag} from '@/components/Htag'
import {FeedbackMessengers} from '@/components/forms/feedbackMessengers'
import modalStyles from './modalForm.module.sass'
import formStyles from './feedbackForm.module.sass'

export const YANDEX_REVIEWS_URL =
    'https://yandex.by/maps/org/varanistroymarket/237921068612/reviews/?ll=37.547144%2C55.692582&utm_source=share&z=16'

type FeedbackResultProps = {
    onClose: () => void
}

export const FeedbackSuccessResult = ({onClose}: FeedbackResultProps) => (
    <div className={formStyles.result}>
        <div className={formStyles.resultHero}>
            <div className={`${formStyles.statusIcon} ${formStyles.statusSuccess}`} aria-hidden="true"/>
            <h2 className={formStyles.resultTitle}>Спасибо за оценку</h2>
            <p className={formStyles.resultSubtitle}>Ваш отзыв помогает нам становиться лучше</p>
        </div>

        <div className={modalStyles.button}>
            <ButtonComponent apperance="primary" size="large" type="button" callBack={onClose}>
                <Htag tag="link">Закрыть</Htag>
            </ButtonComponent>
        </div>

        <div className={formStyles.resultDivider}/>

        <div className={`${formStyles.resultSection} ${formStyles.yandexCard}`}>
            <p className={formStyles.yandexText}>Вы так же можете оставить отзыв в Яндекс:</p>
            <Link
                href={YANDEX_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={formStyles.yandexLink}
                aria-label="Оставить отзыв в Яндекс"
            >
                <Image src="/messIcons/yandex.svg" width={44} height={44} alt="Яндекс"/>
            </Link>
        </div>

        <div className={formStyles.resultSection}>
            <FeedbackMessengers/>
        </div>
    </div>
)

export const FeedbackErrorResult = ({onClose, onRetry}: FeedbackResultProps & { onRetry: () => void }) => (
    <div className={formStyles.result}>
        <div className={formStyles.resultHero}>
            <div className={`${formStyles.statusIcon} ${formStyles.statusFail}`} aria-hidden="true"/>
            <h2 className={formStyles.resultTitle}>Не удалось отправить</h2>
            <p className={formStyles.resultSubtitle}>
                Произошла ошибка при отправке. Попробуйте ещё раз или напишите нам в мессенджерах.
            </p>
        </div>

        <div className={formStyles.resultButtons}>
            <div className={modalStyles.button}>
                <ButtonComponent apperance="primary" size="large" type="button" callBack={onRetry}>
                    <Htag tag="link">Попробовать снова</Htag>
                </ButtonComponent>
            </div>
            <div className={modalStyles.button}>
                <ButtonComponent apperance="secondary" size="large" type="button" callBack={onClose}>
                    <Htag tag="link">Закрыть</Htag>
                </ButtonComponent>
            </div>
        </div>

        <div className={formStyles.resultDivider}/>

        <div className={formStyles.resultSection}>
            <FeedbackMessengers/>
        </div>
    </div>
)

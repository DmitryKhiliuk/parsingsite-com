import {Htag} from '@/components/Htag';
import styles from './twoSection.module.sass';
import {CardButtonAi} from "@/app/(services)/servicesAI/_twoSection/cardButtonAI/cardButtonAI";
import Link from "next/link";
import {AI, AI2} from "@/const/routes";

type TwoSectionProps = {
    data: any,
    except?: number  // кроме этого индекса
    another_title?: string // другой заголовок
}

// Компонент TwoSection отвечает за вывод блока с кнопками-карточками для секции AI
export const TwoSection = ({data, except, another_title}: TwoSectionProps) => {
    // count — ограничение на количество карточек (максимум 9)
    let count = 0
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции (может быть переопределён через another_title) */}
                <div className={styles.title}>
                    <Htag tag={'h3'}>{another_title || data.title}</Htag>
                </div>
                <div className={styles.cards}>
                    {/* Выводим карточки-кнопки, исключая индекс except и ограничивая до 9 штук */}
                    {Object.values(data.cards_buttons || data).map((item: any, index) => {
                        if (except && index !== except && count < 9) {
                            count += 1
                            return <Link href={`${AI}/${item.slug}`} key={index}><CardButtonAi title={item.card_title || item.main_title} icon={item.img}/></Link>
                        }
                        // Если нет except или достигнут лимит, выводим обычную карточку
                        return <Link href={`${AI}/${item.slug}`} key={index}><CardButtonAi title={item.card_title || item.main_title} icon={item.img}/></Link>
                    })}
                </div>
            </div>
        </div>
    )
        ;
};

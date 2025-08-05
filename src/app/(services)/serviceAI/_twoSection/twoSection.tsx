import {Htag} from '@/components/Htag';
import styles from './twoSection.module.sass';
import {CardButtonAi} from "@/app/(services)/serviceAI/_twoSection/cardButtonAI/cardButtonAI";
import Link from "next/link";
import {AI2, CASES} from "@/const/routes";

const data = [
    {title: 'Диалоговые ассистенты, чат-боты, ИИ агенты для бизнеса', icon: '/ai_pic/cards_pic/1.svg'},
    {title: 'Предиктивная аналитика', icon: '/ai_pic/cards_pic/1.svg'},
    {title: 'Самообучающиеся AI-системы', icon: '/ai_pic/cards_pic/1.svg'},
    {title: 'Когнитивные поисковые системы для бизнеса', icon: '/ai_pic/cards_pic/1.svg'},
    {title: 'Креативные AI-технологии', icon: '/ai_pic/cards_pic/1.svg'},
    {title: 'Web-приложения для бизнеса на основе ИИ', icon: '/ai_pic/cards_pic/1.svg'},
    {title: 'Автоматизация процессов с помощью ИИ для бизнеса', icon: '/ai_pic/cards_pic/1.svg'},
]

type TwoSectionProps = {
    data: any,
    except?: number  // кроме этого индекса
    another_title?: string // другой заголовок
}


export const TwoSection = ({data, except, another_title}: TwoSectionProps) => {
    console.log(data)
    let count = 0
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}>
                    <Htag tag={'h3'}>{another_title || data.title}</Htag>
                </div>
                <div className={styles.cards}>
                    {Object.values(data.cards_buttons || data).map((item: any, index) => {
                        if (except && index !== except && count < 9) {
                            count += 1
                            return <Link href={`${AI2}/${item.slug}`} key={index}><CardButtonAi title={item.card_title || item.main_title} icon={item.img}/></Link>
                        }
                        return <Link href={`${AI2}/${item.slug}`} key={index}><CardButtonAi title={item.card_title || item.main_title} icon={item.img}/></Link>
                    })}
                </div>
            </div>
        </div>
    )
        ;
};


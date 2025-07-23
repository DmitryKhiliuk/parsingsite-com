import {Htag} from '@/components/Htag';
import styles from './twoSection.module.sass';
import {CardButtonAi} from "@/app/(services)/serviceAI/_twoSection/cardButtonAI/cardButtonAI";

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
    data: any
}


export const TwoSection = ({data}: TwoSectionProps) => {
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}>
                    <Htag tag={'h3'}>{data.title}</Htag>
                </div>
                <div className={styles.cards}>
                    {Object.values(data.cards_buttons).map((item: any, index) => (
                        <CardButtonAi key={index} title={item.card_title} icon={item.img}/>
                    ))}
                </div>
            </div>
        </div>
    )
        ;
};


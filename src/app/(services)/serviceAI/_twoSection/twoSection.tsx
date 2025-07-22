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


export const TwoSection = () => {
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}>
                    <Htag tag={'h3'}>Наши ИИ решения для вашего бизнеса</Htag>
                </div>
                <div className={styles.cards}>
                    {data.map((item, index) => (
                        <CardButtonAi key={index} title={item.title} icon={item.icon}/>
                    ))}
                </div>
            </div>
        </div>
    )
        ;
};


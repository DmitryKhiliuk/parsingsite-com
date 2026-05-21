import React from 'react'
import Link from 'next/link'
import Instagram from '../../../public/contactsIcons/ri_instagram-fill.svg'
import Facebook from '../../../public/contactsIcons/logos_facebook.svg'
import Whatsapp from '../../../public/contactsIcons/logos_whatsapp-icon.svg'
import Max from '../../../public/contactsIcons/max.svg'
import Telegram from '../../../public/contactsIcons/logos_telegram-icon.svg'
import {addressForMessenger} from '@/data/address'
import formStyles from './feedbackForm.module.sass'

const iconByName: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
    telegram: Telegram,
    max: Max,
    whatsapp: Whatsapp,
    instagram: Instagram,
    facebook: Facebook,
}

const order = ['telegram', 'max', 'whatsapp', 'instagram', 'facebook']

export const FeedbackMessengers = () => (
    <div className={formStyles.messengersBlock}>
        <p className={formStyles.messengersTitle}>Оставайтесь с нами на связи:</p>
        <div className={formStyles.messengers}>
        {order.map((name) => {
            const item = addressForMessenger.find((m) => m.name === name)
            const Icon = iconByName[name]
            if (!item || !Icon) return null
            return (
                <Link
                    key={name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={formStyles.iconLink}
                    aria-label={name}
                >
                    <Icon className={formStyles.icon}/>
                </Link>
            )
        })}
        </div>
    </div>
)

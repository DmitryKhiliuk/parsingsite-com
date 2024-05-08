import {MainSection} from "@/app/_mainSection";
import {OurServices} from "@/app/_ourServices";
import {ServicesDetail} from "@/app/_servicesDetail";
import {AboutMain} from "@/app/_aboutMain";
import {Numbers} from "@/app/_numbers";
import {OrderParser} from "@/app/_orderParser";
import {ClientSpeaking} from "@/app/_clientSpeaking";
import {SectionsFaq} from "@/app/_sectionsFAQ";
import type {Metadata} from "next";


export const metadata: Metadata = {
    title: "Парсер сайтов, товаров, данных в Excel CSV JSON",
    description: "Ищете парсер сайтов для сбора данных или товаров с сайтов конкурентов? Закажите парсинг сайтов в таблицу Ексель, CSV JSON у нас со скидкой!",
};

export default function Home() {
    return (
        <main>

            <MainSection/>
            <OurServices/>
            <ServicesDetail/>
            <AboutMain/>
            <Numbers version={'white'}/>
            <OrderParser/>
            <ClientSpeaking/>
            <SectionsFaq/>
        </main>
    );
}

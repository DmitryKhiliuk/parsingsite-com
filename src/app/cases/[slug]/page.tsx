import React from "react";
import { Metadata } from "next";
import { CASES, MAIN, WP } from "@/const/routes";
import styles from "./casesItem.module.sass";
import { BreadCrumbs } from "@/components/BreadCrumbs";
import { CrumbsType } from "@/types/types";
import { Htag } from "@/components/Htag";
import { getDataItemPageForCases } from "@/requests/cases";
import { TenSection } from "@/app/(services)/servicesAI/_tenSection";
import { ProductsInBlog } from "@/components/productsInBlog/productsInBlog";

const viewData = {
    title: "Закажите разработку решений для вашего бизнеса",
    list: {
        item_1: "Напишите нам и наш менеджер свяжется с вами",
        item_2: "Бесплатно проконсультируем по всем вопросам",
        item_3: "Мы создадим отличный продукт",
    },
};

export async function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Promise<Metadata> {
    const res = await getDataItemPageForCases(params.slug);
    const data: any = Object.values(res[0].acf.cases)[0];
    const h1 = data.title;
    return {
        title: `Кейсы: ${h1} – parsingsite.ru`,
        description: `Подробный кейс на тему: ${h1} – работаем по всей России и СНГ`,
    };
}

const Page = async ({ params }: { params: { slug: string } }) => {
    // Получаем данные кейса по slug из параметров
    const res = await getDataItemPageForCases(params.slug);
    // Извлекаем объект данных кейса из ответа
    const data: any = Object.values(res[0].acf.cases)[0];
    console.log(res);

    // Формируем массив хлебных крошек для навигации
    const crumbs: CrumbsType[] = [
        { label: "Главная", url: MAIN },
        { label: "Кейсы", url: `${CASES}/categories/all` },
        { label: data.short_title, url: "" },
    ];
    // Формируем HTML-контент кейса для вывода на страницу
    const htmlContent = (
        <div
            dangerouslySetInnerHTML={{ __html: data.content }}
            style={{ whiteSpace: "pre-line" }}
        />
    );
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    {/* Хлебные крошки */}
                    <div>
                        <BreadCrumbs data={crumbs} />
                    </div>
                </div>
                {/* Заголовок кейса */}
                <div className={styles.title}>
                    <Htag tag={"h1"}>{data.title}</Htag>
                </div>
                {/* Основной контент кейса */}
                <div className={styles.content}>{htmlContent}</div>
                {/* Дополнительный фрейм (может быть для медиа/доп. информации) */}
                <div className={styles.frame}></div>
            </div>
            <TenSection dataSource={viewData} place={"parts"} />
            <div style={{ marginBottom: 60, marginTop: 60 }}>
                <ProductsInBlog />
            </div>
        </div>
    );
};

export default Page;

import {permanentRedirect} from "next/navigation";
import type {Metadata} from "next";


export const metadata: Metadata = {
    title: "Блог - Парсинг сайтов",
    description: "Блог - . Парсинг сайтов .Заказать парсинг сайтов, товаров. Получение и обновление данных в Excel формате.",
};

const Blog = async () => {

    permanentRedirect(`/blog/categories/all?per_page=9`)
};

export default Blog;

